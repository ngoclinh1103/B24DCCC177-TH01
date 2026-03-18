export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},
	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},

	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	
	{
		path: '/',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
  path: '/guess-number',
  name: ' Guess Number',
  component: './guess-number',
},

{
  path: '/todolist',
  name: 'Todo List',
  component: './todolist',
},
{
  path: '/oan-tu-ti',
  name: 'Oẳn Tù Tì',
  component: './OanTuTi',
},
{
  path: '/question-bank',
  name: 'Ngân hàng câu hỏi',
  component: './QuestionBank',
},
{
  path: '/employees',
  name: 'Nhân viên',
  component: './employees',
},

{
  path: '/services',
  name: 'Dịch vụ',
  component: './services',
},

{
  path: '/appointments',
  name: 'Lịch hẹn',
  component: './appointments',
},

{
  path: '/reviews',
  name: 'Đánh giá',
  component: './reviews',
},

{
  path: '/reports',
  name: 'Thống kê',
  component: './reports',
},

	{
		component: './exception/404',
	},
	
  
];

