let config;
if (process.env.NODE_ENV !== 'production') {
	//测试环境
	config = {
		prefix: "/api/advertise",
		testPrefix: "/api/advertise"
	}
	// #ifndef H5
	config = {
		prefix: "http://192.168.0.177:9000/api/advertise",
		testPrefix: "http://192.168.0.177:8000/api"
	}
	// #endif

} else {
	//正式环境
	config = {
		prefix: "https://mobile.shbml.cn/api/advertise",
		testPrefix: "https://mobile.shbml.cn/api"
	}
	// #ifndef H5
	config = {
		prefix: "https://mobile.shbml.cn/api/advertise",
		testPrefix: "https://mobile.shbml.cn/api"
	}
	// #endif
}
export default config;