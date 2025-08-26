const { ModuleFederationPlugin } = require('webpack').container;
const { VueLoaderPlugin } = require('vue-loader');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
    mode: 'development',
    entry: './src/main.js',
    output: {
        publicPath: 'http://localhost:3002/',
        filename: 'bundle.js',
    },
    module: {
        rules: [
            {
                test: /\.vue$/,
                loader: 'vue-loader',
            },
            {
                test: /\.js$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: ['@babel/preset-env'],
                    },
                },
            },
            {
                test: /\.css$/,
                use: ['vue-style-loader', 'css-loader'],
            },
            {
                test: /\.svg$/,
                use: ['file-loader'],
            },
        ],
    },
    devServer: {
        port: 3002,
        historyApiFallback: true,
    },
    plugins: [
        new VueLoaderPlugin(),
        new ModuleFederationPlugin({
            name: 'vue_app',
            filename: 'remoteEntry.js',
            exposes: {
                './VueComponent': './src/VueComponent.js',
            },
            shared: {
                vue: { singleton: true, eager: true },
                react: { singleton: true, eager: true },
                'react-dom': { singleton: true, eager: true },
                rxjs: { singleton: true, eager: true },
            },
        }),
        new HtmlWebpackPlugin({
            template: './index.html',
        }),
    ],
};