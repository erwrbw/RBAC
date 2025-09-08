const menuList = [
  {
    title: '首页', // 菜单标题名称
    index: '/home', // 对应的 path
    icon: 'House', // 图标名称
    isPublic: true, //公共的
  },
  {
    title: '用户管理',
    index: '/user',
    icon: 'User',
  },
  {
    title: '角色管理',
    index: '/role',
    icon: 'SwitchFilled',
  },
  {
    title: '学员',
    index: '/students',
    icon: 'location',
    children: [
      // 子菜单列表
      {
        title: '学校管理',
        index: '/school',
        icon: 'School',
      },
      {
        title: '专业管理',
        index: '/major',
        icon: 'OfficeBuilding',
      },
      {
        title: '班级管理',
        index: '/class',
        icon: 'GoldMedal',
      },
      {
        title: '学生管理',
        index: '/student',
        icon: 'UserFilled',
      },
    ],
  },
]

export default menuList
