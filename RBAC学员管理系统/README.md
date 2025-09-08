1、搭建

1.1 项目初始化

1.2 项目配置
(1)eslint配置（js代码检测工具）
(2)stylelint配置 (检测css代码)

通过 pnpm run lint:eslint 检测语法
如果出现不规范，通过 pnpm run lint:eslint-fix 修改

(3)prettler配置 (格式化工具)

pnpm run format 格式化所有代码

(4)husky配置 (在代码提交前触发git hook，自动执行pnpm run format 进行格式化)

(5)commitlint配置 (用于检查 Git 提交消息是否符合特定的格式规范。它通常和 husky 等工具结合使用，确保团队成员在提交代码时，提交消息保持一致并遵循约定。)

(6)preinstall 强制使用pnpm包管理器工具 (防止bug出现，统一包管理)

2、项目集成

2.1 集成element-plus

2.2 src别名配置 (vite.config.ts 和 tsconfig.app.json)

2.3 环境变量配置 (开发环境、测试环境、生产环境)

2.4 mock数据

mock 数据是指在开发和测试过程中，使用虚拟的或伪造的数据来模拟真实的数据或接口返回值。这种技术通常用于后端 API 尚未完成或无法访问时，前端开发者可以使用 Mock 数据来模拟服务器的响应，确保应用程序的各个功能可以正常工作。

2.5 封装Axios对象

创建实例，请求拦截器，响应拦截器

2.6 API接口统一管理 (api文件夹统一管理)

测试时 App.vue 使用 .then 报错, 需要在 index.ts 里使用 return 返回 Promise 对象

3、路由配置

采用 history 模式
组件懒加载 component: () => import("@/views/404/index.vue")
通配符路由 path: '/:pathMatch(._)_'

4、系统登陆管理

找Form表单，布局，相关内容(校验规则，表单数据等)

定义大仓库，小仓库

点击登录,result 打印 undefined
export const reqLogin = (data: loginFormData) => request.post<any, loginResponseData>(API.LOGIN_URL, data)
export const reqLogin = (data: loginFormData) => { request.post<any, loginResponseData>(API.LOGIN_URL, data) }
第一个只有一行，默认为返回值；第二个有括号包裹，没有返回值
user小仓库里接收到的 result 给了 loginResponseData 类型会报错(data)

登录页面左边和上边会留有空白，position要设置top和left为0

5、项目布局

三个模块
头部区域设计，找下拉列表，设置时间
定时器清除 (提高性能，防止内存泄露)

6、真实接口 替换 mock接口

产生跨域问题
api index.ts
报错
[Error] Origin http://localhost:5173 is not allowed by Access-Control-Allow-Origin. Status code: 200
[Error] XMLHttpRequest cannot load http://localhost:3000/login due to access control checks.
[Error] Failed to load resource: Origin http://localhost:5173 is not allowed by Access-Control-Allow-Origin. Status code: 200 (login, line 0)
[错误] 由于 Access-Control-Allow-Origin 的限制，Origin http://localhost:5173 不被允许。状态码：200
[错误] 由于访问控制检查，无法加载 http://localhost:3000/login 的 XMLHttpRequest。
[错误] 加载资源失败：Origin http://localhost:5173 不被允许通过 Access-Control-Allow-Origin。状态码：200

解决跨域： 配置代理
server: {
proxy: {
[env.VITE_APP_BASE_API]: {
target: env.VITE_APP_SERVICE_URL,
changeOrigin: true,
rewrite: (path) => path.replace(/^\/dev-api/,'')
}
}
}

修改 baseURL 改为真实接口

修改 api (使用userInfoData) 和 pinia (使用 JSON 来转换 token -> user)

主页面调用小仓库方法获取用户名

7、左侧导航实现

Menu菜单

动态展示菜单项 (抽离菜单基本信息/config/menuConfig.ts , 递归展示菜单项)

在vue3里面，v-if 的优先级比 v-for要高，如果同时使用 v-if 所使用的值是 v-for遍历出来的值，会报错
嵌套一层 template 模版， 先 v-for 遍历，再 v-if 判断

递归方法重点

判断是否拥有权限
1、当前登录的用户是否是超级管理员（admin）
2、当前的item是否为公开的 (isPublic)
3、当前登录的用户权限列表（menus）中是否包含 item 的 index

// !! 转换为布尔值， 如果有children，在children数组中查找 menus 里面是否有数组中的 index ，如果有就返回
return !!item.children.find((child: MenuChildrenData) => menus.indexOf(child.index) !== -1)

计算需要展示的菜单项

// 如果直接连接数组就不是二级菜单了
menuNodes = menuNodes.concat(tempArr)
// 使用 ... 拿到前三个数据，再加上children
let obj = { ...item, children: tempArr }
menuNodes.push(obj)

子页面路由配置 (meta)

:router 和 :default-openeds 要动态绑定

:router="true" 动态绑定将 router 作为布尔值 true，可以直接用于布尔运算。
router="true" 静态绑定会将 router 传递为字符串 "true"，无法直接用于布尔运算。

:default-openeds="['/students']" 动态绑定将 default-openeds 作为数组传递，Vue 可以识别并处理该数组。
default-openeds="['/students']" 静态绑定会将 ['/students'] 作为字符串处理，可能无法按预期工作。

每次刷新页面，菜单栏和对应页面不匹配
:default-active="route.path" 动态绑定当前路径

8、退出登录和修改密码

我使用表单修改密码，假如我点击修改密码弹出弹窗，输入一半后不想改了，点击取消退出后，在点击修改密码，弹窗内容还在，如何解决
使用 resetField 重置表单,并且使用 nextTick 包裹

nextTick 的典型场景：当有动态渲染的元素（如通过 v-if 或 v-show 控制的弹窗或表单）时，确保相关 DOM 已经被完全渲染再执行一些操作，比如表单重置或焦点设置。

权限校验
当用户未登录时，不让访问非登录页面，应该回到登录页面进行登录，如果已登录，再访问登录页面则直接进入首页
采用 Vue Router 中的路由前置钩子函数（beforeEach），在前置中根据路由地址校验是否此路由是否允许访问。

没有传递 pinia 参数，导致报错
const useStore = useUserStore(pinia)

如果你在 Vue 组件中使用 Pinia，Pinia 会自动注入，无需手动传递 pinia 参数。
但在组件外部，比如路由守卫、API 文件等情况下，你需要手动传入 pinia 实例，以确保 store 的正确初始化和使用。

9、角色管理

点击添加角色后，页面没显示，但后台有数据
在点击事件里，弹窗消失后，应该再执行一次 getRoleList() 刷新一下仓库数据

树形控件

打开权限弹窗应该有点击行的名字而不是空着重写
父组件传递 currentRow 当前行数据即可
子组件接受 const props = defineProps(['role'])
updateRole = reactive({ ...props.role }) 注意这里不是只传 name，而是整个对象 props.role

这里面父子组件传值使用 ref

1. 在子组件中暴露属性或方法：子组件中需要提供父组件可以访问的值或者方法。
2. 在父组件中使用 ref 绑定子组件：在父组件的模板中，通过 ref 绑定子组件。
3. 通过 ref 访问子组件的值或方法：父组件中可以通过 this.$refs 或 ref 获取子组件的实例，然后调用子组件的方法或访问它的属性。

点击设置权限后报错
TypeError: authRef.value.getMenus is not a function. (In 'authRef.value.getMenus()', 'authRef.value.getMenus' is undefined)
没有将子组件定义方法暴露出去 defineExpose({ getMenus })

选中教师，点击设置权限，退出后选中学生，再点击设置权限出现的还是教师的权限界面
这是由于在 Vue 中组件状态没有被正确更新造成的。你当前使用了 props.role 将选中的角色信息传递给子组件 Auth，但是当父组件的 currentRow 发生变化时，子组件的 updateRole 数据并没有同步更新，导致出现你所描述的问题：即当切换选中项时，子组件仍显示之前的角色信息。

用 v-if 控制 Auth 组件的重新渲染
<Auth :role="currentRow" ref="authRef" v-if="roleAuthVisible"></Auth>

watch监听 监听 `props.role` 的变化
watch(() => props.role, (newVal) => {
if (newVal) {
updateRole.name = newVal.name
updateRole = reactive({ ...newVal })
checkedKeys = [...newVal.menus]
}
})

checkedKeys = props.role.menus 直接引用了原数组，会共享相同的引用，修改任一变量会影响到另一个。
checkedKeys = [...props.role.menus] 创建了数组的拷贝，二者不共享引用，修改 checkedKeys 不会影响到 props.role.menus。

10、用户管理

删除用户点击后有正确提示，但没删掉
api里 传值时应该传入对象形式的userId ，即 {userId}

编辑用户点击之后，缺少数据，而且会出现上一个人的信息
首先这里不需要重置表单了，
其次一次性更新多个属性，可以使用 Object.assign() 方法，这样可以保持响应式对象不变，并更新其属性，不用直接赋值的方法

处理分页时，currentPage实时传递后没反应
传递后还要调用getUserList获取数据 (page-size 同理)

11、学校管理

索引问题
我现在有11个数据，如果每页15个那没问题，但是如果每页有五个，那我到第二页，索引就从1开始了，而不是从6开始，如何解决
动态设置index值
const indexMethod = (index: number) => {
return (currentPage.value - 1) \* pageSize.value + index + 1
}

12、角色管理

刷新数据缺失问题(未解决)

班级管理注意异步内容

13、学员管理

输入提示

图片上传

富文本

点击编辑回调传\_id值问题

添加页面滑动问题
在主页面样式添加 overflow-y: auto;

14、首页管理

echarts

15、request

如果当前用户操作任何功能过程中发现权限被修改需重新登录获取最新权限

Loading加载数据时显示动态效果

异常信息统一处理
