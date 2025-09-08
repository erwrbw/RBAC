function createUserList() {
  return {
    status: 0,
    data: [
      {
        token: 'Admin Token',
        _id: '641280fdc5ff3cb994002003',
        username: 'test1',
        name: '测试用户1',
        password: '1234',
        phone: '13112345678',
        role_id: '640ec59a9f6e3402f8edd4ec',
        create_time: 1678934269969,
        __v: 0,
        role: {
          _id: '640ec59a9f6e3402f8edd4ec',
          name: '管理员',
          menus: [
            '/home',
            '/user',
            '/role',
            '/school',
            '/majors',
            '/student',
            '/class',
          ],
          create_time: 1678689690752,
          __v: 0,
          auth_time: 1678952409061,
          auth_name: 'test1',
        },
      },
      {
        token: 'System Token',
        _id: '64098cc6984047a6c854b303',
        username: 'admin',
        password: 'admin',
        create_time: 1678347462193,
        __v: 0,
        role: {
          menus: [],
        },
      },
    ],
  }
}
export default [
  // 用户登录接口
  {
    url: '/mock/login',
    method: 'post',
    response: ({ body }) => {
      const { username, password } = body
      // 使用上面的创建用户列表方法，判断当前用户是否存在
      const checkUser = createUserList().data.find(
        (item) => item.username == username && item.password == password,
      )
      // 没有查询到此用户
      if (!checkUser) {
        return { status: 1, msg: '用户名或密码错误' }
      }
      // 如果查询到，则返回成功
      const { token } = checkUser
      return { status: 0, data: { token } }
    },
  },
  // 获取用户信息
  {
    url: '/mock/user/info',
    method: 'get',
    response: (request) => {
      // 参数为headers : { token }
      const token = request.headers.token
      const checkUser = createUserList().data.find(
        (item) => item.token == token,
      )
      if (!checkUser) {
        return { status: 1, msg: '获取用户信息失败' }
      }
      return { status: 0, data: { ...checkUser } }
    },
  },
]
