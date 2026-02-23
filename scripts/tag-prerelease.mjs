// 子プロセス実行用のAPIをNode.js標準ライブラリから読み込む
import { execSync, spawnSync } from 'node:child_process';

// 第1引数でプリリリース種別を受け取る（alpha または rc）
const prereleaseType = process.argv[2];
const validTypes = ['alpha', 'rc'];

if (!validTypes.includes(prereleaseType)) {
  console.error(
    `第1引数には ${validTypes.join(' または ')} を指定してください。受け取った値: ${prereleaseType ?? '(未指定)'}`
  );
  process.exit(1);
}

// 現在チェックアウト中のGitブランチ名を取得する（例: develop/4）
const branchName = execSync('git rev-parse --abbrev-ref HEAD', {
  // 文字列として受け取るためにUTF-8を指定
  encoding: 'utf8',
  // 末尾改行を除去して扱いやすくする
}).trim();

// ブランチ名が develop/XXXX 形式かどうかを判定し、XXXX 部分を取り出す
const match = branchName.match(/^develop\/(.+)$/);

// 形式が違う場合は誤タグを防ぐためにエラー終了する
if (!match) {
  console.error(
    `現在のブランチ名 "${branchName}" は "develop/XXXX" 形式ではありません。`
  );
  process.exit(1);
}

// 取り出した XXXX にプリリリース種別を付けて prerelease 名を作る（例: XXXX-alpha）
const prereleaseName = `${match[1]}-${prereleaseType}`;

// commit-and-tag-version に渡す引数を組み立てる
const args = [
  // タグの接頭辞を {type}/v に固定する（例: alpha/v, rc/v）
  '--tag-prefix',
  `${prereleaseType}/v`,
  // changelog の更新はスキップする
  '--skip.changelog',
  // prerelease 指定を有効にする
  '--prerelease',
  // develop/XXXX から作った prerelease 名を渡す
  prereleaseName,
  // npm run tag:alpha -- --dry-run のような追加引数をそのまま引き継ぐ
  ...process.argv.slice(3),
];

// 実際に commit-and-tag-version を実行し、標準入出力をそのまま表示する
const result = spawnSync('commit-and-tag-version', args, {
  // 実行結果ログを親プロセス（このスクリプト）のコンソールに表示
  stdio: 'inherit',
  // Windows環境でもコマンド解決しやすいように shell 経由で実行
  shell: true,
});

// 起動自体に失敗した場合はエラーメッセージを表示して終了
if (result.error) {
  console.error(result.error.message);
  process.exit(1);
}

// 子プロセスの終了コードをそのまま返して、npm 側の成功/失敗判定を一致させる
process.exit(result.status ?? 1);
