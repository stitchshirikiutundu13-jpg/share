import conventional from '@commitlint/config-conventional';

export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // wipを追加（conventionalのtype一覧を継承して拡張）
    'type-enum': [2, 'always', [...conventional.rules['type-enum'][2], 'wip']],
    // subjectを必須にする
    'subject-empty': [2, 'never'],
    // // scope を必須にする
    // 'scope-empty': [2, 'never'],
    // 日本語を許容するためcase制限を無効化
    'subject-case': [0],
    // 日本語は文字数が多くなるため上限を緩める
    'header-max-length': [1, 'always', 100],
    // subject末尾のピリオド禁止を無効化（日本語の「。」対策）
    'subject-full-stop': [0],
  },
};
