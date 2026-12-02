input.onButtonPressed(Button.A, function () {
    music.play(music.stringPlayable("C F F C E - C F ", 120), music.PlaybackMode.UntilDone)
    basic.showString("ronaldo")
    basic.showString("meesi")
    basic.showString("mo salah")
    basic.showLeds(`
        # # # # #
        . . # . .
        . . # . .
        # # # # #
        . . . . .
        `)
})
basic.forever(function () {
	
})
