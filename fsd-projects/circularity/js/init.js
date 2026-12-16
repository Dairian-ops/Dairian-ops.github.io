var init = function (window) {
    'use strict';

    var
        draw = window.opspark.draw,
        physikz = window.opspark.racket.physikz,

        app = window.opspark.makeApp(),
        canvas = app.canvas,
        view = app.view,
        fps = draw.fps('#000');

    window.opspark.makeGame = function () {

        window.opspark.game = {};
        var game = window.opspark.game;

        ///////////////////
        // PROGRAM SETUP //
        ///////////////////

        // TODO 1: Declare and initialize variables
        var circles = [];

        // TODO 2: Create a function that draws a circle
        function drawCircle() {

            var circle = draw.randomCircleInArea(
                canvas, true, true, "#621313", 2
            );

            physikz.addRandomVelocity(circle, canvas, 5, 5);

            view.addChild(circle);

            circles.push(circle);
        }

        // TODO 3 and TODO 7: Create 100 circles
        for (var i = 0; i < 100; i++) {
            drawCircle();
        }

        ///////////////////
        // PROGRAM LOGIC //
        ///////////////////

        function update() {

            // TODO 4, 5, 8, 9:
            // Loop through every circle in the array

            for (var i = 0; i < circles.length; i++) {

                var eachCircle = circles[i];

                // Update the circle's position
                physikz.updatePosition(eachCircle);

                // Check whether the circle left the screen
                game.checkCirclePosition(eachCircle);
            }
        }

        /*
        TODO 6:
        Check whether a circle has gone off the screen.
        Move it to the opposite side.
        */

        game.checkCirclePosition = function (circle) {

            if (circle.x > canvas.width) {
                circle.x = 0;

            } else if (circle.x < 0) {
                circle.x = canvas.width;

            } else if (circle.y > canvas.height) {
                circle.y = 0;

            } else if (circle.y < 0) {
                circle.y = canvas.height;
            }
        };

        /////////////////////////////////////////////////////////////
        // --- NO CODE BELOW HERE --- DO NOT REMOVE THIS CODE --- //
        /////////////////////////////////////////////////////////////

        view.addChild(fps);
        app.addUpdateable(fps);

        game.circles = circles;
        game.drawCircle = drawCircle;
        game.update = update;

        app.addUpdateable(window.opspark.game);
    }
};

// DO NOT REMOVE THIS CODE
if ((typeof process !== 'undefined') &&
    (typeof process.versions.node !== 'undefined')) {

    module.exports = init;
}
