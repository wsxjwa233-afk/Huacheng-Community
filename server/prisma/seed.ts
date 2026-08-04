import { PrismaClient, OfferingType, PublicationStatus } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const permissions = [
    ['dashboard:read', '查看工作台'],
    ['users:manage', '管理用户'],
    ['offerings:manage', '管理服务和课程'],
    ['content:manage', '管理短剧和文章'],
    ['orders:manage', '管理订单'],
    ['home:manage', '管理首页配置'],
    ['accounts:manage', '管理后台账号']
  ] as const

  const permissionRecords = new Map<string, string>()
  for (const [code, name] of permissions) {
    const permission = await prisma.permission.upsert({
      where: { code },
      update: { name },
      create: { code, name }
    })
    permissionRecords.set(code, permission.id)
  }

  const roleDefinitions = [
    { code: 'SUPER_ADMIN', name: '超级管理员', permissions: permissions.map(([code]) => code) },
    { code: 'OPERATOR', name: '运营人员', permissions: ['dashboard:read', 'users:manage', 'offerings:manage', 'orders:manage', 'home:manage'] },
    { code: 'EDITOR', name: '内容编辑', permissions: ['dashboard:read', 'content:manage', 'home:manage'] }
  ] as const

  const roleRecords = new Map<string, string>()
  for (const definition of roleDefinitions) {
    const role = await prisma.role.upsert({
      where: { code: definition.code },
      update: { name: definition.name },
      create: { code: definition.code, name: definition.name }
    })
    roleRecords.set(definition.code, role.id)
    for (const permissionCode of definition.permissions) {
      const permissionId = permissionRecords.get(permissionCode)
      if (permissionId) {
        await prisma.rolePermission.upsert({
          where: { roleId_permissionId: { roleId: role.id, permissionId } },
          update: {},
          create: { roleId: role.id, permissionId }
        })
      }
    }
  }

  const admin = await prisma.adminUser.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      passwordHash: await hash('admin123', 10),
      name: '系统管理员'
    }
  })
  await prisma.adminUserRole.upsert({
    where: { adminUserId_roleId: { adminUserId: admin.id, roleId: roleRecords.get('SUPER_ADMIN')! } },
    update: {},
    create: { adminUserId: admin.id, roleId: roleRecords.get('SUPER_ADMIN')! }
  })

  const user = await prisma.user.upsert({
    where: { username: 'demo-user' },
    update: {},
    create: { username: 'demo-user', passwordHash: await hash('demo123', 10), nickname: '演示用户', phone: '13800000000' }
  })

  const offering = await prisma.offering.upsert({
    where: { id: 'seed-community-cleaning' },
    update: {},
    create: {
      id: 'seed-community-cleaning',
      type: OfferingType.COMMUNITY,
      name: '上门打扫',
      category: '家政',
      description: '专业保洁人员上门提供家庭清洁服务。',
      price: 80,
      rating: 4.8,
      volume: 286,
      status: PublicationStatus.PUBLISHED
    }
  })

  await prisma.offering.upsert({
    where: { id: 'seed-education-class' },
    update: {},
    create: {
      id: 'seed-education-class',
      type: OfferingType.EDUCATION,
      name: '儿童兴趣体验',
      category: '幼儿园服务',
      description: '面向社区儿童的兴趣体验课程。',
      price: 68,
      rating: 4.8,
      volume: 52,
      status: PublicationStatus.PUBLISHED
    }
  })

  await prisma.banner.upsert({
    where: { id: 'seed-banner-1' },
    update: {},
    create: {
      id: 'seed-banner-1',
      title: '社区家政服务节',
      detail: '首单立减 30 元',
      sortOrder: 1,
      status: PublicationStatus.PUBLISHED
    }
  })

  await prisma.notification.createMany({
    data: [
      { userId: user.id, type: 'activity', title: '社区家政服务节', content: '首单立减 30 元，优惠名额有限。' },
      { userId: user.id, type: 'system', title: '欢迎使用华町社区', content: '你的演示账号已经准备就绪。' }
    ],
    skipDuplicates: true
  })

  console.log('Seed complete. Admin: admin / admin123. User: demo-user / demo123.')
  void offering
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
