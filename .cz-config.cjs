module.exports = {
  // タイプ (Conventional Commits)
  types: [
    { value: 'feat', name: 'feat:  新機能' },
    { value: 'fix', name: 'fix:   バグ修正' },
    { value: 'docs', name: 'docs:  ドキュメントのみの変更' },
    { value: 'style', name: 'style: フォーマット等（機能に影響なし）' },
    { value: 'refactor', name: 'refactor: リファクタリング（機能変更なし）' },
    { value: 'perf', name: 'perf:  パフォーマンス改善' },
    { value: 'test', name: 'test:  テスト追加/修正' },
    { value: 'build', name: 'build: ビルド関連' },
    { value: 'ci', name: 'ci:    CI関連' },
    { value: 'chore', name: 'chore: 雑務（依存更新等）' },
    { value: 'revert', name: 'revert: リバート' },
    { value: 'wip', name: 'wip:   作業途中（マージ前に整理すること）' },
  ],

  // スコープ（プロジェクトに合わせて編集可）
  // apps/配下、packages/配下
  scopes: ['apps/common', 'apps/app1', 'pkg/pkg1'],

  // プロンプトの文言（日本語）
  messages: {
    type: '変更の種類を選んでください:',
    scope: '変更箇所を入力してください（任意）:',
    customScope: 'スコープ(commitlint, toolsなど)を入力してください:',
    subject: '短い説明を入力してください（必須）:',
    body: '変更の詳細を入力してください（任意）:\n',
    breaking: '破壊的変更の場合は内容を記述してください（任意）:',
    confirmCommit: 'コミットしても良いですか？(Yes: Enter, No: Ctrl + C)',
  },

  // カスタムスコープを手入力で許可するか
  allowCustomScopes: true,

  // どの type のときに breaking change を尋ねるか
  allowBreakingChanges: ['feat', 'fix'],

  // スキップする質問（配列）
  skipQuestions: ['footer', 'ticketNumber'],

  // subject の最大文字数（数値）
  subjectLimit: 100,

  // 本文の改行文字
  breaklineChar: '\n',

  // 破壊的変更を最初に尋ねるか
  askForBreakingChangeFirst: false,
};
