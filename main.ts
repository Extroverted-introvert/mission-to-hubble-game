function createAsteroids() {
    
    info.startCountdown(60)
    asteroidList = [assets.image`
            asteroid0
            `, assets.image`
            asteroid1
            `, assets.image`
            asteroid2
            `]
    while (info.countdown() > 0) {
        projectile = sprites.createProjectileFromSide(asteroidList._pickRandom(), randint(-75, -25), randint(-25, 25))
        projectile.setPosition(160, randint(5, 115))
        pause(randint(250, 1000))
    }
}

function startGame() {
    
    discovery = sprites.create(assets.image`
            discoveryShuttle
            `, SpriteKind.Player)
    info.setLife(3)
    scene.setBackgroundImage(assets.image`
        spaceBackground
        `)
    scroller.scrollBackgroundWithSpeed(-50, 0)
    controller.moveSprite(discovery, 75, 75)
    discovery.setStayInScreen(true)
    createAsteroids()
}

info.onCountdownEnd(function on_countdown_end() {
    
    hubble = sprites.create(assets.image`
            hubbleTelescope
            `, SpriteKind.Player)
    hubble.setPosition(140, 55)
    music.play(music.melodyPlayable(music.spooky), music.PlaybackMode.InBackground)
    scroller.scrollBackgroundWithSpeed(0, 0)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Projectile, function on_on_overlap(sprite: Sprite, otherSprite: Sprite) {
    music.play(music.melodyPlayable(music.knock), music.PlaybackMode.InBackground)
    sprites.destroy(otherSprite)
    info.changeLifeBy(-1)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Player, function on_on_overlap2(sprite2: Sprite, otherSprite2: Sprite) {
    sprites.destroyAllSpritesOfKind(SpriteKind.Player)
    sprites.destroyAllSpritesOfKind(SpriteKind.Projectile)
    music.play(music.melodyPlayable(music.powerUp), music.PlaybackMode.InBackground)
    scene.setBackgroundImage(assets.image`
        kellyScreen
        `)
    game.showLongText("Success !!!", DialogLayout.Bottom)
    game.reset()
})
let hubble : Sprite = null
let discovery : Sprite = null
let projectile : Sprite = null
let asteroidList : Image[] = []
scene.setBackgroundImage(assets.image`
    splashScreen
    `)
game.showLongText("Space Vision", DialogLayout.Bottom)
scene.setBackgroundImage(assets.image`
    kellyScreen
    `)
game.showLongText("Hello Explorer!!", DialogLayout.Bottom)
startGame()
