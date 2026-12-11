// pages/P2/P2.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    query:{},
    goodList:[],
    page:1,     //默认请求第一页的数据
    pageSize:10, //默认每页请求数据10条
    total:0,     //数据总数，默认为0
    isloading:false
  },


  getGoodList(){
    this.setData({
      isloading:false
    })

    wx.showLoading({
      title: '数据加载中。。。'
    }),

    wx.request({
      url:'https://applet-base-api-t.itheima.net/categories/'+this.data.query.id+'/shops',
      method:'GET',
      data:{
        _page:this.data.page,
        _limit:this.data.pageSize
      },
      success:(res)=>{
        console.log(res)
        this.setData({
          goodList:[...this.data.goodList,...res.data],
          total:res.header['X-Total-Count']-0
        })
      },
      complete:()=>{
        wx.hideLoading()
        this.setData({isloading:false})
        wx.stopPullDownRefresh()
      }
    })
  },



  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log(options) 
    this.setData({
      query:options
    }),
    this.getGoodList()
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {
    wx.setNavigationBarTitle({
      title: this.data.query.name
    })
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
    // 重置关键信息
    this.setData({
      page:1,
      goodList:[],
      total:0
    })
    // 重新发起请求
    this.getGoodList(()=>{
      wx.stopPullDownRefresh()
    })
  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {
    if(this.data.page * this.data.pageSize >= this.data.total){
    // 证明没有下一页数据
    return wx.showToast({
    title:"数据加载完！",
    icon:'none'
    })}
    if(this.data.isloading) return

    this.setData({
      page:this.data.page + 1
    })

    this.getGoodList()
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})