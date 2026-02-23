## コミットの設定

## install

```sh
npm install --save-dev husky commitizen cz-customizable commit-and-tag-version @commitlint/config-conventional @commitlint/cli 
```

- `husky`
  - フック
- `commitizen`
  - コミットメッセージの入力補助
- `cz-customizable`
  - `commitizen`のカスタム
- `commit-and-tag-version`
  - バージョンの自動付与やタグの作成、CHANGELOG.mdの作成
- `commitlint`
  - コミットメッセージのリンター


## 設定

**`commitlint.config.mjs`**

[commitlint.config.mjs](./commitlint.config.mjs)

**`.cz-config.cjs`**

[.cz-config.cjs](./.cz-config.cjs)

**`package.json`**

- `tag:alpha`
  - 仕様確認用tag作成用のためリリースノートの作成はしない。
- `tag:rc`
  - リリース前の試験用tag作成用のためリリースノートの作成はしない。

```json
  "scripts": {
    "prepare": "husky || true",
    "tag:alpha": "node ./scripts/tag-prerelease.mjs alpha",
    "tag:rc": "node ./scripts/tag-prerelease.mjs rc",
    "release": "commit-and-tag-version",
    "release:dry": "commit-and-tag-version --dry-run",
    "commit": "cz"
  },
  "config": {
    "commitizen": {
        "path": "cz-customizable"
    },
    "cz-customizable": {
        "config": ".cz-config.cjs"
    }
  },
```

**`.husky/commit-msg`**

[.husky/commit-msg](./.husky/commit-msg)

**`.versionrc`**

例\
```json
{ "type": "feat",     "section": "Features" }   // CHANGELOGの見出しに載せる
{ "type": "chore",    "hidden": true }           // CHANGELOGに載せない
```

[.versionrc](./.versionrc)

CHANGELOG に載る（visible）

| type     | セクション見出し         |
| -------- | ------------------------ |
| feat     | Features                 |
| fix      | Bug Fixes                |
| perf     | Performance Improvements |
| refactor | Refactors                |
| docs     | Documentation            |
| revert   | Reverts                  |

CHANGELOG に載らない（hidden）

| type  | 理由                         |
| ----- | ---------------------------- |
| build | 利用者に不要なビルド内部情報 |
| ci    | 同上                         |
| chore | 雑務・依存更新は記録不要     |
| style | 機能に影響なし               |
| test  | テスト変更は利用者に不要     |
| wip   | 作業途中のため当然非表示     |
