const path = require('path');
const fs = require('fs');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const TerserPlugin = require('terser-webpack-plugin');

// JS 폴더 경로
const jsDir = path.resolve(__dirname, './src/js');
// SCSS 폴더 경로
const scssDir = path.resolve(__dirname, './src/scss');

// JS 파일 자동 탐색 -> entry 생성
const jsEntries = fs
  .readdirSync(jsDir)
  .filter(file => path.extname(file) === '.js')
  .reduce((entries, file) => {
    const name = path.basename(file, '.js');
    entries[name] = path.join(jsDir, file);
    return entries;
  }, {});

// SCSS 파일 자동 탐색 -> entry 객체 생성
const scssEntries = fs
  .readdirSync(scssDir)
  .filter(file => path.extname(file) === '.scss')
  .reduce((entries, file) => {
    const name = path.basename(file, '.scss');
    entries[name] = path.join(scssDir, file);
    return entries;
  }, {});

// React 엔트리 정의
const reactEntries = {
  portfolio: './src/react/app/main.jsx',
};

// 최종 entry 합치기
const entry = { ...jsEntries, ...reactEntries };
const isProduction = process.env.NODE_ENV === 'production';

console.log('🧠 JS 엔트리:', entry);
console.log('🎨 SCSS 엔트리:', scssEntries);
console.log('process.env.NODE_ENV >>>>', process.env.NODE_ENV);
module.exports = [
  {
    mode: isProduction ? 'production' : 'development',
    entry: entry,
    output: {
      path: path.resolve(__dirname, '../resources/js'),
      filename: '[name].min.js',
    },
    devtool: 'inline-source-map',
    devServer: {
      static: {
        directory: path.join(__dirname, '../resources/js'),
      },
      compress: true,
      port: 9000,
    },
    resolve: {
      alias: {
        '@react': path.resolve(__dirname, 'src/react'),
        '@js': path.resolve(__dirname, 'src/js'),
        '@portfolio': path.resolve(__dirname, 'src/react/features/portfolio'),
      },
      extensions: ['.js', '.jsx'],
    },
    optimization: isProduction
      ? {
          minimize: true,
          minimizer: [
            new TerserPlugin({
              terserOptions: {
                compress: {
                  drop_console: true, // 💡 console.log 제거
                },
              },
              extractComments: false, // 주석 제거
            }),
          ],
        }
      : {},
    module: {
      rules: [
        {
          test: /\.(js|jsx)$/,
          exclude: /node_modules/,
          use: {
            loader: 'babel-loader',
            options: {
              presets: [
                [
                  '@babel/preset-react',
                  {
                    runtime: 'automatic',
                  },
                ],
              ],
            },
          },
        },
      ],
    },
  },
  {
    mode: isProduction ? 'production' : 'development',
    entry: scssEntries,
    output: {
      path: path.resolve(__dirname, '../resources/css'), // JS는 필요없으므로 빈 폴더
      filename: '[name].css.js', // 더미 파일 (CSS는 MiniCssExtractPlugin이 따로 추출)
    },
    module: {
      rules: [
        {
          test: /\.scss$/,
          use: [
            MiniCssExtractPlugin.loader,
            {
              loader: 'css-loader',
              options: {
                url: false, // public 이미지 경로 충돌 방지!
              },
            },
            'sass-loader',
          ],
        },
      ],
    },
    plugins: [
      new MiniCssExtractPlugin({
        filename: '../css/[name].min.css', // 💡 진짜 CSS는 여기에!
      }),
    ],
  },
];
