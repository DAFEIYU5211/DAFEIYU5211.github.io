const sass = require('sass');
const fs = require('fs');
const path = require('path');

module.exports = function(grunt) {
  grunt.registerTask('sass:dev', 'Compile tranquilpeak.scss with Dart Sass', function() {
    const src = path.resolve('source/_css/tranquilpeak.scss');
    const dest = path.resolve('source/assets/css/tranquilpeak.css');
    const result = sass.compile(src, {
      style: 'expanded',
      quietDeps: true,
      logger: { warn() {} }
    });
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, result.css);
    grunt.log.ok('Compiled ' + dest);
  });
};
