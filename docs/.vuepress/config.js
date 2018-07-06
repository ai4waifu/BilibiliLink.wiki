module.exports = {
	dest: 'BBLink',
	locales: {
		'/en/': {
			lang: 'en-US',
			title: 'BBLink',
			description: 'Vue-powered Static Site Generator'
		},
		'/zh/': {
			lang: 'zh-CN',
			title: 'BBLink',
			description: 'Bilibili 下行链路'
		}
	},
	serviceWorker: true,
	themeConfig: {
		repo: 'Moe-Net/BilibiliLink',
		editLinks: true,
		docsDir: 'docs',
		markdown: {
			lineNumbers: true,
			config: md => {
				// 使用更多的 markdown-it 插件!
				md.use(require('markdown-it-highlightjs'))
			}
		},
		sidebar: [
			{
				title: 'Introduce',
				collapsable: false,
				children: [
					'/zh/start/Readme',
					'/zh/start/Design'
				]
			},
			{
				title: 'Photos',
				children: [

				]
			}
		]
	}
};
