// pages/xialashuxin/xialashuaxin.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    times : 0 ,
    colorList:[ ],
    isloading:false
  },

  getColors(){
    this.setData({
      isloading:true
    })
    wx.showLoading({      //添加loading框
      title: '颜色加载中...',
    })

    wx.request({
      url:"https://applet-base-api-t.itheima.net/api/color",
      method:'GET',
      success:({data:res})=>{
        console.log(res.data)
        this.setData({
          colorList : [...this.data.colorList,...res.data]//当前的list和新拉取的list相拼接
        })
      },
      complete : ()=>{
        this.setData({
          isloading:false
        })
        wx.hideLoading()    //loading框隐藏
      }
    })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.getColors()
    
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
      wx.stopPullDownRefresh()
  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {
    console.log("触发了上拉触底的事件")
    if(this.data.isloading)return
    this.getColors()
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})