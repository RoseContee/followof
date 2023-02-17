const mix = require('laravel-mix')
const path = require('path')

/*
 |--------------------------------------------------------------------------
 | Mix Asset Management
 |--------------------------------------------------------------------------
 |
 | Mix provides a clean, fluent API for defining some Webpack build steps
 | for your Laravel applications. By default, we are compiling the CSS
 | file for the application as well as bundling up all the JS files.
 |
 */

mix.webpackConfig({
        resolve: {
            alias: {
                '@': path.resolve(__dirname, 'resources/js/src'),
                '@views': path.resolve(__dirname, 'resources/js/views'),
                '@assets': path.resolve(__dirname, 'resources/assets')
            }
        },
        stats: {
            children: true,
        }
    })
    .vue()
    .js('resources/js/app.js', 'public/js')
    .sass('resources/scss/app.scss', 'public/css')
    .copy('resources/assets/favicon.png', 'public')
    .copy('resources/assets/images/video/intro.mov', 'public/images/video/intro.mov')
    .copyDirectory('resources/assets/images/cards', 'public/images/cards')
    //.postCss('resources/css/app.css', 'public/css', [
        //
    //])


if (mix.inProduction()) {
    mix.version()
    mix.webpackConfig({
        output: {
            //publicPath: '/followof/public/',
            //publicPath: '/public/',
            chunkFilename: 'js/chunks/[name].[chunkhash].js',
        }
    })
} else {
    mix.webpackConfig({
        output: {
            //publicPath: '/followof/public/',
            //publicPath: '/public/',
            chunkFilename: 'js/chunks/[name].js',
        }
    }).options({
        //resourceRoot: '/followof/public'
    })
}
