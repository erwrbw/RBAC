## 1. 登录

### 请求URL：

```
http://localhost:3000/login
```

### 请求方式：

```
POST
```

### 参数类型

```
|参数		|是否必选 |类型     |说明
|username    |Y       |string   |用户名
|password    |Y       |string   |密码
```

### 返回示例：

```
成功:
  {
    "status": 0,
    "data": {
      "_id": "5c3b297dea95883f340178b0",
      "password": "21232f297a57a5a743894a0e4a801fc3",
      "username": "admin",
      "create_time": 1547381117891,
      "__v": 0,
      "role": {
        "menus": []
      }
    }
  }
失败
  {
    "status": 1,
    "msg": "用户名或密码不正确!"
  }
```

## 2. 获取天气信息(支持jsonp)

### 请求URL：

```
https://tianqiapi.com/free/day
```

### 请求方式：

```
GET
```

### 参数类型

```
|参数			|是否必选 |类型      |说明
|appid    	 |Y       |string   |用户appid
|appsecret   |Y       |string   |用户appsecret
|unescape    |Y       |Int   	|是否转义中文,如果您希望json不被unicode, 直接输出中文, 请传此参数: 1
|city    	 |Y       |string   |城市名称
```

### 返回示例：

```
成功:
  {
	"cityid": "101050101",
	"city": "哈尔滨",
	"update_time": "14:21",
	"wea": "多云",
	"wea_img": "yun",
	"tem": "4",
	"tem_day": "6",
	"tem_night": "-5",
	"win": "北风",
	"win_speed": "3级",
	"win_meter": "14km\/h",
	"air": "34"
 }
失败
  {
	"errcode": 100,
	"errmsg": "appid\u9519\u8bef!"
  }
```

## 3. 添加角色

### 请求URL：

```
http://localhost:3000/manage/role/add
```

### 请求方式：

```
POST
```

### 参数类型:

```
|参数		     |是否必选 |类型     |说明
|name    |Y       |string   |角色名称
```

### 返回示例：

```
{
  "status": 0,
  "data": {
    "name": "测试2",
    "menus": [],
    "_id": "616d14165c525a1782ef0bfe",
    "create_time": 1634538518506,
    "__v": 0
  }
}
```

## 4. 获取角色列表

### 请求URL：

```
http://localhost:3000/manage/role/list
```

### 请求方式：

```
GET
```

### 参数类型: 

```
无
```

### 返回示例：

```
{
  "status": 0,
  "data": [
    {
      "_id": "614441a3a8edad019bb0e114",
      "name": "管理员",
      "menus": [
        "/class",
        "/role",
        "/home",
        "/student",
        "/user",
        "/majors",
        "/home",
        "/student",
        "/students",
        "/school"
      ],
      "create_time": 1631863203832,
      "__v": 0,
      "auth_name": "admin",
      "auth_time": 1633940151022
    },
    {
      "_id": "614442aba8edad019bb0e12e",
      "name": "学管",
      "menus": [
        "/students",
        "/student"
      ],
      "create_time": 1631863467764,
      "__v": 0,
      "auth_time": 1633940158544,
      "auth_name": "admin"
    },
    {
      "_id": "614442c3a8edad019bb0e134",
      "name": "教师",
      "menus": [
        "/class",
        "/student"
      ],
      "create_time": 1631863491961,
      "__v": 0,
      "auth_name": "admin",
      "auth_time": 1633943040617
    },
    {
      "_id": "614469be03462dc1900233de",
      "name": "测试4",
      "menus": [],
      "create_time": 1631873470523,
      "__v": 0,
      "auth_name": "admin",
      "auth_time": 1632360253428
    },
    {
      "_id": "614469eb03462dc1900233e0",
      "name": "测试5",
      "menus": [],
      "create_time": 1631873515642,
      "__v": 0
    },
    {
      "_id": "616d14165c525a1782ef0bfe",
      "name": "测试2",
      "menus": [],
      "create_time": 1634538518506,
      "__v": 0
    }
  ]
}
```

## 5. 更新角色(给角色设置权限)

### 请求URL：

```
http://localhost:3000/manage/role/update
```

### 请求方式：

```
POST
```

### 参数类型:

```
|参数		     |是否必选  |类型     |说明
|_id          |Y       |string   |角色ID
|menus        |Y       |array    |权限key数组
|auth_time    |Y       |number   |权限时间
|auth_name    |Y       |string   |权限人姓名
```

### 返回示例：

```
{
    "status": 0,
    "data": {
        "menus": [
            "/role",
            "/charts/bar",
            "/home",
            "/category",
            "/user"
        ],
        "_id": "5ca9eaa1b49ef916541160d3",
        "name": "测试",
        "create_time": 1554639521749,
        "__v": 0,
        "auth_time": 1559469116470,
        "auth_name": "admin"
    }
}
```

## 6. 添加用户

### 请求URL：

```
http://localhost:3000/manage/user/add
```

### 请求方式：

```
POST
```

### 参数类型

```
|参数		|是否必选 |类型     |说明
|username    |Y       |string   |用户名
|password    |Y       |string   |密码
|phone       |N       |string   |手机号
|name        |N       |string   |姓名
|role_id     |N       |string   |角色ID
```

### 返回示例：

```
成功:
  {
    "status": 0,
    "data": {
      "_id": "5c3b382c82a14446f4ffb647",
      "username": "admin6",
      "password": "d7b79bb6d6f77e6cbb5df2d0d2478361",
      "phone": "13712341234",
      "name": "测试",
      "create_time": 1547384876804,
      "__v": 0
    }
  }
失败
  {
    "status": 1,
    "msg": "此用户已存在"
  }
```

## 7. 根据id查询用户

### 请求URL：

```
http://localhost:3000/manage/user/find
```

### 请求方式：

```
GET
```

### 参数类型

```
|参数		|是否必选 |类型     |说明
|_id         |Y       |string   |ID

```

### 返回示例：

```
成功:
  {
      "status": 0,
      "data": null
  }
失败
  { 
  	"status": 1, 
  	"msg": '根据id查询用户异常, 请重新尝试' 
  }
```

## 8. 更新用户

### 请求URL：

```
http://localhost:3000/manage/user/update
```

### 请求方式：

```
POST
```

### 参数类型

```
|参数		|是否必选 |类型     |说明
|_id         |Y       |string   |ID
|username    |N       |string   |用户名
|phone       |N       |string   |手机号
|name        |N       |string   |姓名
|role_id     |N       |string   |角色ID
```

### 返回示例：

```
成功:
  {
    "status": 0,
    "data": {
      "_id": "5c3b382c82a14446f4ffb647",
      "username": "admin6",
      "password": "d7b79bb6d6f77e6cbb5df2d0d2478361",
      "phone": "13712341234",
      "name": "测试2",
      "create_time": 1547384876804,
      "__v": 0
    }
  }
失败
  {
    "status": 1,
    "msg": "此用户已存在"
  }
```

## 9. 获取所有用户列表

### 请求URL：

```
http://localhost:3000/manage/user/all
```

### 请求方式：

```
GET
```

### 参数类型: 

```
无
```

### 返回示例：

```
{
  "status": 0,
  "data": [
    {
      "_id": "61516dc010fc422ded0eb207",
      "username": "jingjing",
      "name": "代静",
      "password": "827ccb0eea8a706c4c34a16891f84e7b",
      "phone": "13133333333",
      "role_id": "614441a3a8edad019bb0e114",
      "create_time": 1632726464736,
      "__v": 0
    },
    {
      "_id": "6151705a10fc422ded0eb213",
      "username": "renlong",
      "name": "任龙",
      "password": "81dc9bdb52d04dc20036dbd8313ed055",
      "phone": "13112345678",
      "role_id": "614442c3a8edad019bb0e134",
      "create_time": 1632727130430,
      "__v": 0
    },
    {
      "_id": "6151707910fc422ded0eb21a",
      "username": "ruizhi",
      "name": "兰睿智",
      "password": "81dc9bdb52d04dc20036dbd8313ed055",
      "phone": "13212345678",
      "role_id": "614442c3a8edad019bb0e134",
      "create_time": 1632727161365,
      "__v": 0
    },
    {
      "_id": "6151708e10fc422ded0eb221",
      "username": "dake",
      "name": "大可",
      "password": "81dc9bdb52d04dc20036dbd8313ed055",
      "phone": "13312345678",
      "role_id": "614442c3a8edad019bb0e134",
      "create_time": 1632727182702,
      "__v": 0
    },
    {
      "_id": "615170a910fc422ded0eb228",
      "username": "nana",
      "name": "房娜",
      "password": "81dc9bdb52d04dc20036dbd8313ed055",
      "phone": "13412345678",
      "role_id": "614442aba8edad019bb0e12e",
      "create_time": 1632727209275,
      "__v": 0
    },
    {
      "_id": "615170c010fc422ded0eb22f",
      "username": "liuxue",
      "name": "刘雪",
      "password": "81dc9bdb52d04dc20036dbd8313ed055",
      "phone": "13512345678",
      "role_id": "614442aba8edad019bb0e12e",
      "create_time": 1632727232474,
      "__v": 0
    },
    {
      "_id": "6152798225e4eaf80cc7f656",
      "username": "dalong",
      "name": "孙大龙",
      "password": "81dc9bdb52d04dc20036dbd8313ed055",
      "phone": "13612345678",
      "role_id": "614442c3a8edad019bb0e134",
      "create_time": 1632795010883,
      "__v": 0
    },
    {
      "_id": "61556a0315975ef59f8252d1",
      "username": "zhanglu",
      "name": "张璐",
      "password": "81dc9bdb52d04dc20036dbd8313ed055",
      "phone": "13112345678",
      "role_id": "614442aba8edad019bb0e12e",
      "create_time": 1632987651531,
      "__v": 0
    }
  ]
}
```

## 10. 获取用户列表（分页）

### 请求URL：

```
http://localhost:3000/manage/user/list
```

### 请求方式：

```
POST
```

### 参数类型:

```
|参数		|是否必选 |类型     |说明
|page     |Y       |string   |当前查询页
|size     |Y       |string   |查询条数
```

### 返回示例：

```
{
  "status": 0,
  "data": {
    "total": 8,
    "data": [
      {
        "_id": "61516dc010fc422ded0eb207",
        "username": "jingjing",
        "name": "代静",
        "password": "827ccb0eea8a706c4c34a16891f84e7b",
        "phone": "13133333333",
        "role_id": "614441a3a8edad019bb0e114",
        "create_time": 1632726464736,
        "__v": 0
      },
      {
        "_id": "6151705a10fc422ded0eb213",
        "username": "renlong",
        "name": "任龙",
        "password": "81dc9bdb52d04dc20036dbd8313ed055",
        "phone": "13112345678",
        "role_id": "614442c3a8edad019bb0e134",
        "create_time": 1632727130430,
        "__v": 0
      },
      {
        "_id": "6151707910fc422ded0eb21a",
        "username": "ruizhi",
        "name": "兰睿智",
        "password": "81dc9bdb52d04dc20036dbd8313ed055",
        "phone": "13212345678",
        "role_id": "614442c3a8edad019bb0e134",
        "create_time": 1632727161365,
        "__v": 0
      },
      {
        "_id": "6151708e10fc422ded0eb221",
        "username": "dake",
        "name": "大可",
        "password": "81dc9bdb52d04dc20036dbd8313ed055",
        "phone": "13312345678",
        "role_id": "614442c3a8edad019bb0e134",
        "create_time": 1632727182702,
        "__v": 0
      },
      {
        "_id": "615170a910fc422ded0eb228",
        "username": "nana",
        "name": "房娜",
        "password": "81dc9bdb52d04dc20036dbd8313ed055",
        "phone": "13412345678",
        "role_id": "614442aba8edad019bb0e12e",
        "create_time": 1632727209275,
        "__v": 0
      },
      {
        "_id": "615170c010fc422ded0eb22f",
        "username": "liuxue",
        "name": "刘雪",
        "password": "81dc9bdb52d04dc20036dbd8313ed055",
        "phone": "13512345678",
        "role_id": "614442aba8edad019bb0e12e",
        "create_time": 1632727232474,
        "__v": 0
      },
      {
        "_id": "6152798225e4eaf80cc7f656",
        "username": "dalong",
        "name": "孙大龙",
        "password": "81dc9bdb52d04dc20036dbd8313ed055",
        "phone": "13612345678",
        "role_id": "614442c3a8edad019bb0e134",
        "create_time": 1632795010883,
        "__v": 0
      },
      {
        "_id": "61556a0315975ef59f8252d1",
        "username": "zhanglu",
        "name": "张璐",
        "password": "81dc9bdb52d04dc20036dbd8313ed055",
        "phone": "13112345678",
        "role_id": "614442aba8edad019bb0e12e",
        "create_time": 1632987651531,
        "__v": 0
      }
    ],
    "roles": [
      {
        "_id": "614441a3a8edad019bb0e114",
        "name": "管理员",
        "menus": [
          "/class",
          "/role",
          "/home",
          "/student",
          "/user",
          "/majors",
          "/home",
          "/student",
          "/students",
          "/school"
        ],
        "create_time": 1631863203832,
        "__v": 0,
        "auth_name": "admin",
        "auth_time": 1633940151022
      },
      {
        "_id": "614442aba8edad019bb0e12e",
        "name": "学管",
        "menus": [
          "/students",
          "/student"
        ],
        "create_time": 1631863467764,
        "__v": 0,
        "auth_time": 1633940158544,
        "auth_name": "admin"
      },
      {
        "_id": "614442c3a8edad019bb0e134",
        "name": "教师",
        "menus": [
          "/class",
          "/student"
        ],
        "create_time": 1631863491961,
        "__v": 0,
        "auth_name": "admin",
        "auth_time": 1633943040617
      },
      {
        "_id": "614469be03462dc1900233de",
        "name": "测试4",
        "menus": [],
        "create_time": 1631873470523,
        "__v": 0,
        "auth_name": "admin",
        "auth_time": 1632360253428
      },
      {
        "_id": "614469eb03462dc1900233e0",
        "name": "测试5",
        "menus": [],
        "create_time": 1631873515642,
        "__v": 0
      },
      {
        "_id": "616d14165c525a1782ef0bfe",
        "name": "测试2",
        "menus": [],
        "create_time": 1634538518506,
        "__v": 0
      }
    ]
  }
}
```

## 11. 删除用户

### 请求URL：

```
http://localhost:3000/manage/user/delete
```

### 请求方式：

```
POST
```

### 参数类型:

```
|参数		|是否必选 |类型     |说明
|userId     |Y       |string   |用户ID
```

### 返回示例：

```
{
  "status": 0
}
```

## 12. 添加学校

### 请求URL：

```
http://localhost:3000/manage/school/add
```

### 请求方式：

```
POST
```

### 参数类型

```
|参数			  |是否必选 |类型      |说明
|schoolname    |Y       |string   |学校名称

```

### 返回示例：

```
成功:
  {
      "status": 0,
      "data": {
        "schoolname": "哈尔滨商业大学",
        "_id": "616d1d875c525a1782ef0c21",
        "__v": 0
      }
  }
失败
  {
      "status": 1,
      "msg": "此学校已存在"
  }
```

## 13. 根据id查询学校

### 请求URL：

```
http://localhost:3000/manage/school/find
```

### 请求方式：

```
GET
```

### 参数类型

```
|参数		|是否必选 |类型     |说明
|_id         |Y       |string   |ID

```

### 返回示例：

```
成功:
  {
      "status": 0,
      "data": {
        "_id": "615118d0f52838fff66340a8",
        "schoolname": "黑龙江大学",
        "__v": 0
      }
 }
失败
  { 
  	"status": 1, 
  	"msg": '根据id查询学校异常, 请重新尝试' 
  }
```

## 14. 更新学校

### 请求URL：

```
http://localhost:3000/manage/school/update
```

### 请求方式：

```
POST
```

### 参数类型

```
|参数		|是否必选 |类型     |说明
|_id         |Y       |string   |ID
|schoolName    |N       |string   |学校名称
```

### 返回示例：

```
成功:
  {
  "status": 0,
  "data": {
    "_id": "6151195bb134b2b99ab046e4",
    "schoolname": "哈尔滨理工大学",
    "__v": 0
  }
 }
失败
  {
    "status": 1,
    "msg": "更新学校信息异常, 请重新尝试"
  }
```

## 15. 获取学校列表（分页）

### 请求URL：

```
http://localhost:3000/manage/school/list
```

### 请求方式：

```
POST
```

### 参数类型:

```
|参数		|是否必选 |类型     |说明
|page     |Y       |string   |当前查询页
|size     |Y       |string   |查询条数
```

### 返回示例：

```
{
  "status": 0,
  "data": {
    "total": 4,
    "data": [
      {
        "_id": "615118d0f52838fff66340a8",
        "schoolname": "黑龙江大学",
        "__v": 0
      },
      {
        "_id": "6151195bb134b2b99ab046e4",
        "schoolname": "哈尔滨理工大学",
        "__v": 0
      },
      {
        "_id": "615569e315975ef59f8252bf",
        "schoolname": "佳木斯大学",
        "__v": 0
      },
      {
        "_id": "616d1d875c525a1782ef0c21",
        "schoolname": "哈尔滨商业大学",
        "__v": 0
      }
    ]
  }
}
```

## 16. 删除学校

### 请求URL：

```
http://localhost:3000/manage/school/delete
```

### 请求方式：

```
POST
```

### 参数类型:

```
|参数		|是否必选 |类型     |说明
|schoolId     |Y       |string   |学校ID
```

### 返回示例：

```
{
  "status": 0
}
```

## 17. 添加专业

### 请求URL：

```
http://localhost:3000/manage/major/add
```

### 请求方式：

```
POST
```

### 参数类型

```
|参数		|是否必选 |类型      |说明
|name    |Y       |string   |专业名称

```

### 返回示例：

```
成功:
  {
      "status": 0,
      "data": {
        "name": "哲学",
        "_id": "616d1f8b5c525a1782ef0c2f",
        "__v": 0
      }
 }
失败
  {
      "status": 1,
      "msg": "此专业已存在"
  }
```

## 18. 根据id查询专业

### 请求URL：

```
http://localhost:3000/manage/major/find
```

### 请求方式：

```
GET
```

### 参数类型

```
|参数		|是否必选 |类型     |说明
|_id         |Y       |string   |ID

```

### 返回示例：

```
成功:
  {
      "status": 0,
      "data": {
        "_id": "61512ab2a8f1f0ba220b0682",
        "name": "计算机科学与技术",
        "__v": 0
      }
 }
失败
  { 
  	"status": 1, 
  	"msg": '根据id查询专业异常, 请重新尝试' 
  }
```

## 19. 更新专业信息

### 请求URL：

```
http://localhost:3000/manage/major/update
```

### 请求方式：

```
POST
```

### 参数类型

```
|参数		|是否必选 |类型     |说明
|_id     |Y       |string   |ID
|name    |Y       |string   |专业名称
```

### 返回示例：

```
成功:
  {
  "status": 0,
  "data": {
    "_id": "6151195bb134b2b99ab046e4",
    "schoolname": "生物科学",
    "__v": 0
  }
 }
失败
  {
    "status": 1,
    "msg": "更新专业信息异常, 请重新尝试"
  }
```

## 20. 获取所有专业列表

### 请求URL：

```
/manage/major/all
```

### 请求方式：

```
GET
```

### 参数类型: 

```
无
```

### 返回示例：

```
{
  "status": 0,
  "data": [
    {
      "_id": "61512ab2a8f1f0ba220b0682",
      "name": "计算机科学与技术",
      "__v": 0
    },
    {
      "_id": "6153beb4d9afc37db446b842",
      "name": "生物制药",
      "__v": 0
    },
    {
      "_id": "6153bebed9afc37db446b848",
      "name": "电子信息",
      "__v": 0
    },
    {
      "_id": "6153becbd9afc37db446b84e",
      "name": "软件工程",
      "__v": 0
    },
    {
      "_id": "616d1f8b5c525a1782ef0c2f",
      "name": "哲学",
      "__v": 0
    }
  ]
}
```

## 21. 获取专业列表（分页）

### 请求URL：

```
http://localhost:3000/manage/major/list
```

### 请求方式：

```
POST
```

### 参数类型:

```
|参数		|是否必选 |类型     |说明
|page     |Y       |string   |当前查询页
|size     |Y       |string   |查询条数
```

### 返回示例：

```
{
  "status": 0,
  "data": {
    "total": 5,
    "data": [
      {
        "_id": "61512ab2a8f1f0ba220b0682",
        "name": "计算机科学与技术",
        "__v": 0
      },
      {
        "_id": "6153beb4d9afc37db446b842",
        "name": "生物制药",
        "__v": 0
      },
      {
        "_id": "6153bebed9afc37db446b848",
        "name": "电子信息",
        "__v": 0
      },
      {
        "_id": "6153becbd9afc37db446b84e",
        "name": "软件工程",
        "__v": 0
      },
      {
        "_id": "616d1f8b5c525a1782ef0c2f",
        "name": "哲学",
        "__v": 0
      }
    ]
  }
}
```

## 22. 删除专业

### 请求URL：

```
http://localhost:3000/manage/major/delete
```

### 请求方式：

```
POST
```

### 参数类型:

```
|参数		|是否必选 |类型     |说明
|majorId     |Y       |string   |专业ID
```

### 返回示例：

```
{
  "status": 0
}
```

## 23. 添加班级

### 请求URL：

```
/manage/class/add
```

### 请求方式：

```
POST
```

### 参数类型

```
|参数			  |是否必选 	|类型      |说明
|name    	   |Y       	|string   |班级名称
|teacher_id    |Y       	|string   |教师id
|manager_id    |Y       	|string   |学管id
|stage    	   |Y       	|string   |授课阶段
```

### 返回示例：

```
成功:
  {
      "status": 0,
      "data": {
        "name": "b0356",
        "teacher_id": "6151707910fc422ded0eb21a",
        "manager_id": "615170c010fc422ded0eb22f",
        "stage": "JS高级",
        "_id": "616d220d5c525a1782ef0c43",
        "__v": 0
      }
 }
失败
  {
      "status": 1,
      "msg": "此班级已存在"
  }
```

## 24. 根据id查询班级

### 请求URL：

```
http://localhost:3000/manage/class/find
```

### 请求方式：

```
GET
```

### 参数类型

```
|参数		|是否必选 |类型     |说明
|_id         |Y       |string   |ID

```

### 返回示例：

```
成功:
  {
      "status": 0,
      "data": {
        "_id": "61517542fde324e0b20d0d8f",
        "name": "b0344",
        "teacher_id": "6151705a10fc422ded0eb213",
        "manager_id": "615170a910fc422ded0eb228",
        "__v": 0,
        "stage": "JS基础"
      }
 }
失败
  { 
  	"status": 1, 
  	"msg": '根据id查询班级异常, 请重新尝试' 
  }
```

## 25. 更新班级信息

### 请求URL：

```
http://localhost:3000/manage/class/update
```

### 请求方式：

```
POST
```

### 参数类型

```
|参数		|是否必选 |类型     |说明
|name    	   |Y       	|string   |班级名称
|teacher_id    |N       	|string   |教师id
|manager_id    |N       	|string   |学管id
|stage    	   |N       	|string   |授课阶段
```

### 返回示例：

```
成功:
  {
      "status": 0,
      "data": {
        "_id": "6152742e737c0b8dc7eab5c3",
        "name": "b0354",
        "teacher_id": "615164823f6a51816a20596e",
        "manager_id": "6151649a3f6a51816a205975",
        "__v": 0,
        "stage": "css3"
      }
 }
失败
  {
    "status": 1,
    "msg": "更新班级信息异常, 请重新尝试"
  }
```

## 26. 获取所有班级列表

### 请求URL：

```
http://localhost:3000/manage/class/all
```

### 请求方式：

```
GET
```

### 参数类型: 

```
无
```

### 返回示例：

```
{
  "status": 0,
  "data": [
    {
      "_id": "61517542fde324e0b20d0d8f",
      "name": "b0344",
      "teacher_id": "6151705a10fc422ded0eb213",
      "manager_id": "615170a910fc422ded0eb228",
      "__v": 0,
      "stage": "JS基础"
    },
    {
      "_id": "6151754afde324e0b20d0d92",
      "name": "b0333",
      "teacher_id": "6151705a10fc422ded0eb213",
      "manager_id": "615170a910fc422ded0eb228",
      "__v": 0,
      "stage": "Vue2.X项目"
    },
    {
      "_id": "61517563fde324e0b20d0d95",
      "name": "b0347",
      "teacher_id": "6151707910fc422ded0eb21a",
      "manager_id": "615170c010fc422ded0eb22f",
      "__v": 0,
      "stage": "JQuery"
    },
    {
      "_id": "6151757cfde324e0b20d0d98",
      "name": "b0346",
      "teacher_id": "6152798225e4eaf80cc7f656",
      "manager_id": "615170c010fc422ded0eb22f",
      "__v": 0,
      "stage": "面向对象"
    },
    {
      "_id": "6152742e737c0b8dc7eab5c3",
      "name": "b0354",
      "teacher_id": "615164823f6a51816a20596e",
      "manager_id": "6151649a3f6a51816a205975",
      "__v": 0,
      "stage": "css3"
    },
    {
      "_id": "61527ee025e4eaf80cc7f6f9",
      "name": "b0352",
      "teacher_id": "6151707910fc422ded0eb21a",
      "manager_id": "615170c010fc422ded0eb22f",
      "stage": "NodeJs",
      "__v": 0
    },
    {
      "_id": "61527f0e25e4eaf80cc7f707",
      "name": "b0350",
      "teacher_id": "6152798225e4eaf80cc7f656",
      "manager_id": "615170c010fc422ded0eb22f",
      "stage": "JAVA基础",
      "__v": 0
    },
    {
      "_id": "616d220d5c525a1782ef0c43",
      "name": "b0356",
      "teacher_id": "6151707910fc422ded0eb21a",
      "manager_id": "615170c010fc422ded0eb22f",
      "stage": "JS高级",
      "__v": 0
    }
  ]
}
```

## 27. 获取班级列表（分页）

### 请求URL：

```
http://localhost:3000/manage/class/list
```

### 请求方式：

```
POST
```

### 参数类型:

```
|参数		|是否必选 |类型     |说明
|page     |Y       |string   |当前查询页
|size     |Y       |string   |查询条数
```

### 返回示例：

```
{
  "status": 0,
  "data": {
    "total": 8,
    "data": [
      {
        "_id": "61517542fde324e0b20d0d8f",
        "name": "b0344",
        "teacher_id": "6151705a10fc422ded0eb213",
        "manager_id": "615170a910fc422ded0eb228",
        "__v": 0,
        "stage": "JS基础"
      },
      {
        "_id": "6151754afde324e0b20d0d92",
        "name": "b0333",
        "teacher_id": "6151705a10fc422ded0eb213",
        "manager_id": "615170a910fc422ded0eb228",
        "__v": 0,
        "stage": "Vue2.X项目"
      },
      {
        "_id": "61517563fde324e0b20d0d95",
        "name": "b0347",
        "teacher_id": "6151707910fc422ded0eb21a",
        "manager_id": "615170c010fc422ded0eb22f",
        "__v": 0,
        "stage": "JQuery"
      },
      {
        "_id": "6151757cfde324e0b20d0d98",
        "name": "b0346",
        "teacher_id": "6152798225e4eaf80cc7f656",
        "manager_id": "615170c010fc422ded0eb22f",
        "__v": 0,
        "stage": "面向对象"
      },
      {
        "_id": "6152742e737c0b8dc7eab5c3",
        "name": "b0354",
        "teacher_id": "615164823f6a51816a20596e",
        "manager_id": "6151649a3f6a51816a205975",
        "__v": 0,
        "stage": "css3"
      }
    ]
  }
}
```

## 28. 删除班级

### 请求URL：

```
http://localhost:3000/manage/class/delete
```

### 请求方式：

```
POST
```

### 参数类型:

```
|参数			|是否必选 |类型      |说明
|classId     |Y       |string   |班级ID
```

### 返回示例：

```
{
  "status": 0
}
```

## 29. 添加学员

### 请求URL：

```
http://localhost:3000/manage/student/add
```

### 请求方式：

```
POST
```

### 参数类型

```
|参数			  	      |是否必选 	|类型      |说明
|name    	           |Y       	|string   |姓名
|gender                |Y       	|string   |性别
|school                |N       	|string   |学校
|major    	           |N       	|string   |专业
|grade    	           |N       	|string   |年级
|education    	       |N       	|string   |学历
|direction    	       |Y       	|string   |学习方向
|id_number    	       |N       	|string   |身份证号码
|phone    	           |Y       	|string   |电话号码
|parent    	           |N       	|string   |家长姓名
|parent_phone    	   |N       	|string   |家长联系电话
|address    	       |N       	|string   |家庭住址
|qq    	               |N       	|string   |QQ号码
|class    	           |Y       	|string   |所在班级
|admission_date    	   |N       	|string   |入学时间
|teacher_id    	       |Y       	|string   |教师id
|manager_id    	       |Y       	|string   |学管id
|pictures    	       |N       	|Array   |照片数组
|note    	           |N       	|string   |备注信息
```

### 返回示例：

```
成功:
 {
  "status": 0,
  "data": {
    "name": "测试200",
    "gender": "0",
    "school": "佳木斯大学",
    "major": " 计算机科学与技术",
    "grade": "3",
    "education": "2",
    "direction": "1",
    "id_number": "230005200008082800",
    "phone": "13212345678",
    "parent": " 家长",
    "parent_phone": "13312345678",
    "address": " 黑龙江省佳木斯市",
    "qq": "1234",
    "class": "b0333",
    "admission_date": "2019-12-09",
    "teacher_id": "6151705a10fc422ded0eb213",
    "manager_id": "61556a0315975ef59f8252d1",
    "pictures": [
      "image-1633658241508.png"
    ],
    "note": "<p style=\"text-align: left;\"><strong><em>测试内容</em></strong></p>",
    "_id": "616d25105c525a1782ef0c50",
    "__v": 0
  }
}
失败
  {
      "status": 1,
      "msg": "此学员已存在"
  }
```

## 30. 根据id查询学员

### 请求URL：

```
http://localhost:3000/manage/student/find
```

### 请求方式：

```
GET
```

### 参数类型

```
|参数		|是否必选 |类型     |说明
|_id         |Y       |string   |ID

```

### 返回示例：

```
成功:
  {
      "status": 0,
      "data": {
        "_id": "615524bccd9a62e05f47b9be",
        "name": "张三",
        "gender": "0",
        "school": "黑龙江大学",
        "major": "计算机科学与技术",
        "grade": "3",
        "education": "2",
        "direction": "1",
        "id_number": "239005198601082814",
        "phone": "13112345678",
        "parent": "李四",
        "parent_phone": "13123456789",
        "address": "哈尔滨市南岗区",
        "qq": "12345",
        "class": "b0344",
        "admission_date": "2021-09-16",
        "teacher_id": "6151705a10fc422ded0eb213",
        "manager_id": "61516dc010fc422ded0eb207",
        "pictures": [
          "image-1632984537975.png",
          "image-1632984536031.jpeg"
        ],
        "note": "<p><em><strong>哈哈哈哈哈</strong></em></p>",
        "__v": 0
      }
 }
失败
  { 
  	"status": 1, 
  	"msg": '根据id查询学员异常, 请重新尝试' 
  }
```

## 31. 更新学员信息

### 请求URL：

```
http://localhost:3000/manage/student/update
```

### 请求方式：

```
POST
```

### 参数类型

```
|参数					  |是否必选     |类型     |说明
|_id    	           |Y       	|string   |学员id
|name    	           |N       	|string   |姓名
|gender                |N       	|string   |性别
|school                |N       	|string   |学校
|major    	           |N       	|string   |专业
|grade    	           |N       	|string   |年级
|education    	       |N       	|string   |学历
|direction    	       |N       	|string   |学习方向
|id_number    	       |N       	|string   |身份证号码
|phone    	           |N       	|string   |电话号码
|parent    	           |N       	|string   |家长姓名
|parent_phone    	   |N       	|string   |家长联系电话
|address    	       |N       	|string   |家庭住址
|qq    	               |N       	|string   |QQ号码
|class    	           |N       	|string   |所在班级
|admission_date    	   |N       	|string   |入学时间
|teacher_id    	       |N       	|string   |教师id
|manager_id    	       |N       	|string   |学管id
|pictures    	       |N       	|Array   |照片数组
|note    	           |N       	|string   |备注信息
```

### 返回示例：

```
成功:
  {
      "status": 0,
      "data": {
        "_id": "615524bccd9a62e05f47b9be",
        "name": "张三",
        "gender": "0",
        "school": "黑龙江大学",
        "major": "计算机科学与技术",
        "grade": "3",
        "education": "2",
        "direction": "1",
        "id_number": "239005198601082814",
        "phone": "13112345678",
        "parent": "李四",
        "parent_phone": "13123456789",
        "address": "哈尔滨市南岗区",
        "qq": "12345",
        "class": "b0344",
        "admission_date": "2021-09-16",
        "teacher_id": "6151705a10fc422ded0eb213",
        "manager_id": "61516dc010fc422ded0eb207",
        "pictures": [
          "image-1632984537975.png",
          "image-1632984536031.jpeg"
        ],
        "note": "<p><em><strong>哈哈哈哈哈</strong></em></p>",
        "__v": 0
      }
 }
失败
  {
    "status": 1,
    "msg": "更新学员信息异常, 请重新尝试"
  }
```

## 32. 获取学员列表（分页）

### 请求URL：

```
http://localhost:3000/manage/student/list
```

### 请求方式：

```
POST
```

### 参数类型:

```
|参数			  |是否必选 |类型     |说明
|page     	   |Y       |string   |当前查询页
|size     	   |Y       |string   |查询条数
|searchMap     |N       |string   |查询条件
```

### 返回示例：

```
{
  "status": 0,
  "data": {
    "total": 206,
    "data": [
      {
        "_id": "615524bccd9a62e05f47b9be",
        "name": "张三",
        "gender": "0",
        "school": "黑龙江大学",
        "major": "计算机科学与技术",
        "grade": "3",
        "education": "2",
        "direction": "1",
        "id_number": "239005198601082814",
        "phone": "13112345678",
        "parent": "李四",
        "parent_phone": "13123456789",
        "address": "哈尔滨市南岗区",
        "qq": "12345",
        "class": "b0344",
        "admission_date": "2021-09-16",
        "teacher_id": "6151705a10fc422ded0eb213",
        "manager_id": "61516dc010fc422ded0eb207",
        "pictures": [
          "image-1632984537975.png",
          "image-1632984536031.jpeg"
        ],
        "note": "<p><em><strong>哈哈哈哈哈</strong></em></p>",
        "__v": 0
      },
      {
        "_id": "61555e6a15975ef59f825193",
        "name": "王五",
        "gender": "1",
        "school": "哈尔滨理工大学",
        "major": "电子信息",
        "grade": "2",
        "education": "1",
        "direction": "2",
        "id_number": "230004199102082815",
        "phone": "13112345678",
        "parent": "家长",
        "parent_phone": "13012345678",
        "address": "黑龙江省佳木斯市",
        "qq": "1234",
        "class": "b0333",
        "admission_date": "2021-09-14",
        "teacher_id": "6151707910fc422ded0eb21a",
        "manager_id": "615170a910fc422ded0eb228",
        "pictures": [
          "image-1632984529782.jpeg",
          "image-1632984536031.jpeg",
          "image-1632984537975.png"
        ],
        "note": "<ol>\n<li>哈哈</li>\n<li>呵呵</li>\n<li>嘿嘿</li>\n</ol>",
        "__v": 0
      },
      {
        "_id": "615fa5a1637e033371514a24",
        "name": "伊鹏",
        "gender": "0",
        "school": "佳木斯大学",
        "major": "计算机科学与技术",
        "grade": "3",
        "education": "2",
        "direction": "1",
        "id_number": "230005200008082800",
        "phone": "13212345678",
        "parent": "家长",
        "parent_phone": "13312345678",
        "address": "黑龙江省佳木斯市",
        "qq": "1234",
        "class": "b0333",
        "admission_date": "2020-04-09",
        "teacher_id": "6151705a10fc422ded0eb213",
        "manager_id": "61556a0315975ef59f8252d1",
        "pictures": [
          "image-1633658241508.png"
        ],
        "note": "<p style=\"text-align: left;\"><strong><em>测试内容</em></strong></p>",
        "__v": 0
      },
      {
        "_id": "615fa63a637e033371514a28",
        "name": "刘禹男",
        "gender": "0",
        "school": "佳木斯大学",
        "major": " 计算机科学与技术",
        "grade": "3",
        "education": "2",
        "direction": "1",
        "id_number": "230005200008082800",
        "phone": "13212345678",
        "parent": " 家长",
        "parent_phone": "13312345678",
        "address": " 黑龙江省佳木斯市",
        "qq": "1234",
        "class": "b0333",
        "admission_date": "2020-04-09",
        "teacher_id": "6151705a10fc422ded0eb213",
        "manager_id": "61556a0315975ef59f8252d1",
        "pictures": [
          "image-1633658241508.png"
        ],
        "note": "<p style=\"text-align: left;\"><strong><em>测试内容</em></strong></p>",
        "__v": 0
      },
      {
        "_id": "61664b293248e59f2fbb1589",
        "name": "测试1",
        "gender": "0",
        "school": "黑龙江大学",
        "major": "生物制药",
        "grade": "3",
        "education": "2",
        "direction": "1",
        "id_number": "230005200008080008",
        "phone": "13112345678",
        "parent": "家长",
        "parent_phone": "13212345678",
        "address": "无",
        "qq": "1234",
        "class": "b0333",
        "admission_date": "Fri Jan 04 2019 08:00:00 GMT+0800 (中国标准时间)",
        "teacher_id": "6151705a10fc422ded0eb213",
        "manager_id": "615170a910fc422ded0eb228",
        "pictures": [
          "image-1634093847413.png"
        ],
        "note": "<p><img src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEMAAABACAMAAAB2gDrvAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyRpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoTWFjaW50b3NoKSIgeG1wTU06SW5zdGFuY2VJRD0ieG1wLmlpZDo4QzI0MkY3OTBGOUQxMUUyQjlGMUIwMUExRUY2Mjg5QiIgeG1wTU06RG9jdW1lbnRJRD0ieG1wLmRpZDo4QzI0MkY3QTBGOUQxMUUyQjlGMUIwMUExRUY2Mjg5QiI+IDx4bXBNTTpEZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOjhDMjQyRjc3MEY5RDExRTJCOUYxQjAxQTFFRjYyODlCIiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOjhDMjQyRjc4MEY5RDExRTJCOUYxQjAxQTFFRjYyODlCIi8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBtZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+6WWcTAAAAUpQTFRFgQEBfQAAfwAAeAAAhQAAMwAAxgAAyQEBvLy8ewAAmgAAZwAATQAAGQAAzAMDwwAAxAAAuwAAygMDvQAAwAAAvgEBzCUlvwAAuAAA1AAAawAAnAAAtwAAzQQE1wMDwAMDlgEBxwMDwgICtQAA0QAAvQICowAA0ikpqQEBpwAAyQMDzSkp6AAAngEBYwAAcQAApAAAvgMDyBERwwkJxQMDwsLCtx0dlCcnoBkZsgAAygQEfQcHjyYmjCYmlyYmPAAAuwICfh4ekCYmRAAAhRMTpAICWAAAkCEhqgEBv76+gAICkiUleAYGyQkJsgsLlAEBgQgIihQURgAANwEBWwAAYhMTygAAtgMD6enphQkJnQUFbQAA6urqlhMTrgAAVwAAagAAkiYmfwgI1WVlgg4OjB0dtAICiSEhZAAAjhMTbhgY6+vr6Ojo////W0WtIQAAAG50Uk5T/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wCgBTwzAAAH1ElEQVR42txWV3sbtxLFYpdYLpntlU1sIimSkVUtS+41vddbUm4vSfj/X3POLC3R+fKmt4BjLDAAzsycGcBSm03rVm2z2ahNq/HWLVoDIKrVuGVrbdRRu93tdu+IdNvtozvdO218MW2370COuvWyqOTTbR9xIxaOuNLeqN5o1OuNeoeQ1giDUYuaFr+tXu+w96koRqPDw9Fhq8UVNHRch4xGrX+qllLK1p50DsS2HAcTSznKsxzlaKUty3K0tpSlbIWZbXnKEz1FqabqeRw40lmU36IRUGslzdI2YAFIBI2pQtdULc+yAVt3EHWDpmHRsh3L0rADw8qxcUbTPRuNU8f2NPyAj/BNOg2xb9Ac7iK8LYfVdsyBspzaM1hoqpFHMCWd49H8DZpGJB5CU54NTsgax9qzQQ0j5A5tIxY4irl0FmUHjQxY5JIfG5zJmNEgNsejYNZUn9aRSecxvBdffPHir4KmJTCwhtC0wwhkTIO242lpFv3oid6SzoPYL1h8/yAaeEeCEJq2EQOdl7Fsx8BDcDBCPriq6s6BaPXvx43GQ6Ixd56QIDzq7diqs+owZTwJDCWplg7WbNbDzm1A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\" /><span style=\"color: #236fa1;\">aaaaaaaa</span></p>",
        "__v": 0
      },
      {
        "_id": "6166836c05843796645699b1",
        "name": "测试2",
        "gender": "0",
        "school": "佳木斯大学",
        "major": " 计算机科学与技术",
        "grade": "3",
        "education": "2",
        "direction": "1",
        "id_number": "230005200008082800",
        "phone": "13212345678",
        "parent": " 家长",
        "parent_phone": "13312345678",
        "address": " 黑龙江省佳木斯市",
        "qq": "1234",
        "class": "b0333",
        "admission_date": "2020-01-09",
        "teacher_id": "6151705a10fc422ded0eb213",
        "manager_id": "61556a0315975ef59f8252d1",
        "pictures": [
          "image-1633658241508.png"
        ],
        "note": "<p style=\"text-align: left;\"><strong><em>测试内容</em></strong></p>",
        "__v": 0
      },
      {
        "_id": "6166837505843796645699b4",
        "name": "测试3",
        "gender": "0",
        "school": "佳木斯大学",
        "major": " 计算机科学与技术",
        "grade": "3",
        "education": "2",
        "direction": "1",
        "id_number": "230005200008082800",
        "phone": "13212345678",
        "parent": " 家长",
        "parent_phone": "13312345678",
        "address": " 黑龙江省佳木斯市",
        "qq": "1234",
        "class": "b0333",
        "admission_date": "2020-01-09",
        "teacher_id": "6151705a10fc422ded0eb213",
        "manager_id": "61556a0315975ef59f8252d1",
        "pictures": [
          "image-1633658241508.png"
        ],
        "note": "<p style=\"text-align: left;\"><strong><em>测试内容</em></strong></p>",
        "__v": 0
      },
      {
        "_id": "6166837a05843796645699b7",
        "name": "测试4",
        "gender": "0",
        "school": "佳木斯大学",
        "major": " 计算机科学与技术",
        "grade": "3",
        "education": "2",
        "direction": "1",
        "id_number": "230005200008082800",
        "phone": "13212345678",
        "parent": " 家长",
        "parent_phone": "13312345678",
        "address": " 黑龙江省佳木斯市",
        "qq": "1234",
        "class": "b0333",
        "admission_date": "2020-01-09",
        "teacher_id": "6151705a10fc422ded0eb213",
        "manager_id": "61556a0315975ef59f8252d1",
        "pictures": [
          "image-1633658241508.png"
        ],
        "note": "<p style=\"text-align: left;\"><strong><em>测试内容</em></strong></p>",
        "__v": 0
      },
      {
        "_id": "6166837d05843796645699ba",
        "name": "测试5",
        "gender": "0",
        "school": "佳木斯大学",
        "major": " 计算机科学与技术",
        "grade": "3",
        "education": "2",
        "direction": "1",
        "id_number": "230005200008082800",
        "phone": "13212345678",
        "parent": " 家长",
        "parent_phone": "13312345678",
        "address": " 黑龙江省佳木斯市",
        "qq": "1234",
        "class": "b0333",
        "admission_date": "2020-01-09",
        "teacher_id": "6151705a10fc422ded0eb213",
        "manager_id": "61556a0315975ef59f8252d1",
        "pictures": [
          "image-1633658241508.png"
        ],
        "note": "<p style=\"text-align: left;\"><strong><em>测试内容</em></strong></p>",
        "__v": 0
      },
      {
        "_id": "6166838805843796645699bd",
        "name": "测试6",
        "gender": "0",
        "school": "佳木斯大学",
        "major": " 计算机科学与技术",
        "grade": "3",
        "education": "2",
        "direction": "1",
        "id_number": "230005200008082800",
        "phone": "13212345678",
        "parent": " 家长",
        "parent_phone": "13312345678",
        "address": " 黑龙江省佳木斯市",
        "qq": "1234",
        "class": "b0333",
        "admission_date": "2020-02-09",
        "teacher_id": "6151705a10fc422ded0eb213",
        "manager_id": "61556a0315975ef59f8252d1",
        "pictures": [
          "image-1633658241508.png"
        ],
        "note": "<p style=\"text-align: left;\"><strong><em>测试内容</em></strong></p>",
        "__v": 0
      }
    ]
  }
}
```

## 33. 删除学员

### 请求URL：

```
http://localhost:3000/manage/student/delete
```

### 请求方式：

```
POST
```

### 参数类型:

```
|参数			 |是否必选 |类型      |说明
|studentId     |Y       |string   |学员ID
```

### 返回示例：

```
{
  "status": 0
}
```

## 34. 校验密码

### 请求URL：

```
http://localhost:3000/manage/user/pwd
```

### 请求方式：

```
POST
```

### 参数类型:

```
|参数			 |是否必选 |类型      |说明
|userId       |Y       |string   |用户ID
|password     |Y       |string   |密码
```

### 返回示例：

```
{
  "status": 0,
  "data": {
    "_id": "6151705a10fc422ded0eb213",
    "username": "renlong",
    "name": "任龙",
    "password": "81dc9bdb52d04dc20036dbd8313ed055",
    "phone": "13112345678",
    "role_id": "614442c3a8edad019bb0e134",
    "create_time": 1632727130430,
    "__v": 0
  }
```

## 35. 修改密码

### 请求URL：

```
http://localhost:3000/manage/user/pwd
```

### 请求方式：

```
PUT
```

### 参数类型:

```
|参数			 |是否必选 |类型      |说明
|userId       |Y       |string   |用户ID
|password     |Y       |string   |密码
```

### 返回示例：

```
成功
{
  "status": 0,
  "msg":'修改密码成功'
}
失败
{
  "status": 1,
  "msg":'密码不正确'
}
```

## 36. 根据年份查询每月学生数量

### 请求URL：

```
http://localhost:3000/manage/student/date
```

### 请求方式：

```
POST
```

### 参数类型:

```
|参数			 |是否必选 |类型      |说明
|year         |Y       |string   |查询年份

```

### 返回示例：

```
{
  "status": 0,
  "data": [
    {
      "_id": "01",
      "count": 4
    },
    {
      "_id": "02",
      "count": 3
    },
    {
      "_id": "03",
      "count": 4
    },
    {
      "_id": "04",
      "count": 3
    },
    {
      "_id": "05",
      "count": 4
    },
    {
      "_id": "06",
      "count": 5
    },
    {
      "_id": "07",
      "count": 4
    },
    {
      "_id": "08",
      "count": 3
    },
    {
      "_id": "09",
      "count": 4
    },
    {
      "_id": "10",
      "count": 5
    },
    {
      "_id": "11",
      "count": 6
    },
    {
      "_id": "12",
      "count": 7
    }
  ]
}
```

## 37. 上传图片

### 请求URL：

```
http://localhost:3000/manage/img/upload
```

### 请求方式：

```
POST
```

### 参数类型:

```
|参数		|是否必选 |类型     |说明
|image   |Y       |文件   |图片文件
```

### 返回示例：

```
{
    "status": 0,
    "data": {
        "name": "image-1559466841118.jpg",
        "url": "http://localhost:5000/upload/image-1559466841118.jpg"
    }
}
```

## 38. 删除图片

### 请求URL：

```
http://localhost:3000/manage/img/delete
```

### 请求方式：

```
POST
```

### 参数类型:

```
|参数		|是否必选 |类型     |说明
|name    |Y       |string   |图片文件名
```

### 返回示例：

```
{
  "status": 0
}
```

## 