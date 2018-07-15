module.exports = {
	dest: 'BBLink',
	locales: {
		'/': {
			lang: 'zh-CN',
			title: 'BBLink'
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
				md.set({breaks: true});
				md.use(require('markdown-it-xxx'))
			}
		},
		sidebar: [
			{
				title: '简介',
				children: [
					'/Start/Readme.md',
					'/Start/Design.md'
				]
			},
			{
				title: '全站爬虫',
				children: []
			}
		]
	}
}
;
