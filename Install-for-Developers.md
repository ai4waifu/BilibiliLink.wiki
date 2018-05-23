如果你已经安装了用户版, 那么请卸掉以免造成干扰.

接着打开如下或任意 `$Path` 目录
```mma
SystemOpen[FileNameJoin@{$UserBaseDirectory, "Applications"}]
```
接着使用git下载以下, 或任意fork项目即可
```sh
git clone git@github.com:Moe-Net/BilibiliLink.git --depth 1
```

使用 `git pull` 同步, 使用`rm -rf BilibiliLink`命令卸载