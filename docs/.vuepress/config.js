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
				md.use(require('markdown-it-highlightjs'))
			}
		},
		sidebar: [
			{
				title: 'Introduce',
				children: [
					'/Start/'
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
