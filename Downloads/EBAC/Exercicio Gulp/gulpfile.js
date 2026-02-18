const { src, dest, watch, series, task } = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const sourcemaps = require('gulp-sourcemaps');
const uglify = require('gulp-uglify');
const imagemin = require('gulp-imagemin')


function comprimeImagens(){
    return src('./src/images/*')
    .pipe(imagemin())
    .pipe(dest('./build/images'))
}

function comprimeJs(){
    return src('./src/scripts/*.js')
    .pipe(uglify())
    .pipe(dest('./build/scripts'));
}

function compilaSass(){
    return src('./src/styles/main.scss')
    .pipe(sourcemaps.init())
    .pipe(sass({outputStyle: 'compressed'}))
    .pipe(sourcemaps.write('./maps'))
    .pipe(dest('./build/styles'));
}


function observaTarefas(){
    watch('./src/styles/main.scss', series(compilaSass));
    watch('./src/scripts/*.js', series(comprimeJs));
    watch('./src/images/*', series(comprimeImagens));
}

const build = series(compilaSass, comprimeJs, comprimeImagens);

exports.default = series(build, observaTarefas);