<template>
  <view v-if="visible" class="ht-booking">
    <view class="ht-booking__mask" :class="{ 'ht-booking__mask--in': visible }" @click="close"></view>

    <view class="ht-booking__panel" :class="{ 'ht-booking__panel--in': visible }">
      <view class="ht-booking__handle"></view>
      <view class="ht-booking__title">{{ title }}</view>

      <view class="ht-booking__form">
        <view class="ht-booking__field">
          <text class="ht-booking__label">预约日期</text>
          <picker mode="date" :start="minDate" :value="form.date" @change="onDateChange">
            <view
              class="ht-booking__input"
              :class="{ 'ht-booking__input--error': errors.date }"
            >
              <text :class="form.date ? 'ht-booking__value' : 'ht-booking__placeholder'">
                {{ form.date ? formatDate(form.date) : '请选择预约日期' }}
              </text>
              <uni-icons type="arrow-down" :size="14" color="#9E9E9E" />
            </view>
          </picker>
          <text v-if="errors.date" class="ht-booking__error">{{ errors.date }}</text>
        </view>

        <view class="ht-booking__field">
          <text class="ht-booking__label">预约时段</text>
          <picker :range="timeSlots" :value="timeIndex" @change="onTimeChange">
            <view
              class="ht-booking__input"
              :class="{ 'ht-booking__input--error': errors.time }"
            >
              <text class="ht-booking__value">{{ form.time }}</text>
              <uni-icons type="arrow-down" :size="14" color="#9E9E9E" />
            </view>
          </picker>
          <text v-if="errors.time" class="ht-booking__error">{{ errors.time }}</text>
        </view>

        <view class="ht-booking__field">
          <text class="ht-booking__label">联系电话</text>
          <view
            class="ht-booking__input"
            :class="{ 'ht-booking__input--error': errors.phone }"
          >
            <input
              v-model="form.phone"
              class="ht-booking__input-inner"
              type="number"
              maxlength="11"
              placeholder="请输入联系电话"
              placeholder-class="ht-booking__placeholder"
            />
          </view>
          <text v-if="errors.phone" class="ht-booking__error">{{ errors.phone }}</text>
        </view>

        <view class="ht-booking__field">
          <text class="ht-booking__label">服务地址</text>
          <view
            class="ht-booking__input"
            :class="{ 'ht-booking__input--error': errors.address }"
          >
            <input
              v-model="form.address"
              class="ht-booking__input-inner"
              maxlength="100"
              placeholder="请填写详细的服务地址"
              placeholder-class="ht-booking__placeholder"
            />
          </view>
          <text v-if="errors.address" class="ht-booking__error">{{ errors.address }}</text>
        </view>

        <view class="ht-booking__field">
          <text class="ht-booking__label">备注信息</text>
          <textarea
            v-model="form.remark"
            class="ht-booking__textarea"
            maxlength="200"
            placeholder="选填，可备注特殊需求"
            placeholder-class="ht-booking__placeholder"
          ></textarea>
        </view>

        <view class="ht-booking__submit" @click="submit">提交预约</view>
      </view>
    </view>
  </view>
</template>

<script>
const WEEK = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

function pad(n) {
  return n < 10 ? '0' + n : '' + n
}

function formatDateText(dateStr) {
  const d = new Date(dateStr.replace(/-/g, '/'))
  return (
    d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日（' + WEEK[d.getDay()] + '）'
  )
}

function tomorrow() {
  const t = new Date()
  t.setDate(t.getDate() + 1)
  return t.getFullYear() + '-' + pad(t.getMonth() + 1) + '-' + pad(t.getDate())
}

export default {
  name: 'ht-booking-popup',
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: '预约服务'
    }
  },
  data() {
    return {
      timeSlots: ['上午 09:00-12:00', '下午 13:00-17:00', '晚上 18:00-21:00'],
      timeIndex: 0,
      form: {
        date: tomorrow(),
        time: '上午 09:00-12:00',
        phone: '',
        address: '',
        remark: ''
      },
      errors: {}
    }
  },
  computed: {
    minDate() {
      return tomorrow()
    }
  },
  watch: {
    visible(val) {
      if (val) {
        this.errors = {}
      }
    }
  },
  methods: {
    formatDate(dateStr) {
      return formatDateText(dateStr)
    },
    onDateChange(e) {
      this.form.date = e.detail.value
      if (this.errors.date) {
        delete this.errors.date
      }
    },
    onTimeChange(e) {
      this.timeIndex = Number(e.detail.value)
      this.form.time = this.timeSlots[this.timeIndex]
      if (this.errors.time) {
        delete this.errors.time
      }
    },
    close() {
      this.$emit('close')
    },
    submit() {
      const errors = {}
      if (!this.form.date || new Date(this.form.date.replace(/-/g, '/')) <= new Date()) {
        errors.date = '请选择有效的预约日期'
      }
      if (!this.form.time) {
        errors.time = '请选择预约时段'
      }
      if (!/^1\d{10}$/.test(this.form.phone)) {
        errors.phone = '请输入正确的手机号码'
      }
      const len = (this.form.address || '').trim().length
      if (len < 5 || len > 100) {
        errors.address = '请填写详细的服务地址'
      }
      this.errors = errors
      if (Object.keys(errors).length > 0) {
        return
      }
      this.$emit('submit', {
        date: this.form.date,
        dateText: formatDateText(this.form.date),
        time: this.form.time,
        phone: this.form.phone,
        address: this.form.address,
        remark: this.form.remark
      })
    }
  }
}
</script>

<style scoped lang="scss">
.ht-booking {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;

  &__mask {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    opacity: 0;
    transition: opacity 200ms ease-out;

    &--in {
      opacity: 1;
    }
  }

  &__panel {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    background: #ffffff;
    border-radius: 16px 16px 0 0;
    padding-bottom: constant(safe-area-inset-bottom);
    padding-bottom: env(safe-area-inset-bottom);
    transform: translateY(100%);
    transition: transform 200ms ease-out;

    &--in {
      transform: translateY(0);
      transition: transform 300ms ease-out;
    }
  }

  &__handle {
    width: 36px;
    height: 4px;
    border-radius: 2px;
    background: #e0e0e0;
    margin: 12px auto 0;
  }

  &__title {
    font-size: 16px;
    font-weight: 500;
    color: #212121;
    text-align: center;
    margin-top: 12px;
  }

  &__form {
    padding: 16px 24px 24px;
  }

  &__field {
    margin-bottom: 16px;
  }

  &__label {
    display: block;
    font-size: 12px;
    color: #757575;
    margin-bottom: 8px;
  }

  &__input {
    height: 44px;
    background: #f5f5f5;
    border-radius: 8px;
    padding: 0 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border: 1px solid transparent;

    &--error {
      border: 1px solid #f44336;
    }
  }

  &__input-inner {
    flex: 1;
    height: 100%;
    font-size: 14px;
    color: #212121;
    background: transparent;
  }

  &__value {
    font-size: 14px;
    color: #212121;
  }

  &__placeholder {
    font-size: 14px;
    color: #9e9e9e;
  }

  &__error {
    display: block;
    font-size: 12px;
    color: #f44336;
    margin-top: 4px;
  }

  &__textarea {
    width: 100%;
    height: 80px;
    background: #f5f5f5;
    border-radius: 8px;
    padding: 12px;
    font-size: 14px;
    color: #212121;
    box-sizing: border-box;
  }

  &__submit {
    height: 48px;
    background: #4caf50;
    border-radius: 24px;
    color: #ffffff;
    font-size: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 16px;
  }
}
</style>
