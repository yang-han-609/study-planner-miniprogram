// components/test1/test1.js
Component({

  /**
   * 组件的属性列表
   */
  properties: {
    max:{//完整定义属性的方式
      type:Number,//属性值的数据类型
      value:10//属性默认值
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    count:0
  },

  /**
   * 组件的方法列表
   */
  methods: {
    addCount(){
      if(this.data.count >= this.properties.max) return
      this.setData({
        count:this.data.count+1
      })
      this._showCount()
    },
    _showCount(){
      wx.showToast({
        title:"count的值是"+this.data.count
      })
    }
  }
})