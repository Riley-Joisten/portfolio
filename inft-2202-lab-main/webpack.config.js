import path from 'path';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import { GenerateSW } from 'workbox-webpack-plugin';

const isProduction = process.env.NODE_ENV == 'production';

const config = {
    entry: './src/client/index.js',
    output: {
        path: path.resolve('dist'),
        filename: '[name].[contenthash].js',
        publicPath: '/',
    },
    devServer: {
        open: true,
        host: 'localhost',
        historyApiFallback: true,
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: './src/client/index.ejs',
        }),
        new MiniCssExtractPlugin({
            filename: '[name].[contenthash].css',
        }),
    ],
    module: {
        rules: [
            {
                test: /\.(js|jsx)$/i,
                loader: 'babel-loader',
            },
            {
                test: /\.ejs$/i,
                use: ['ejs-compiled-loader'],
            },
            {
                test: /\.s?[ac]ss$/i,
                use: [MiniCssExtractPlugin.loader, 'css-loader', 'sass-loader'],
            },
            {
                test: /\.(png|svg|jpg|jpeg|gif)$/i,
                type: 'asset/resource',
                generator: {
                    filename: 'images/[name][ext]'
                }
            },
        ],
    },
    resolve: {
        extensions: ['.js', '.ejs', '.scss'],
    },
};

export default () => {
    if (isProduction) {
        config.mode = 'production';
        config.plugins.push(new GenerateSW());
    } else {
        config.mode = 'development';
    }
    return config;
};