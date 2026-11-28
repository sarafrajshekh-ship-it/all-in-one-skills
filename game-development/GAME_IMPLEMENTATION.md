# Stitch Runner Game Implementation

This document explains the core game mechanics, systems, and how to integrate the game with the existing home screen UI.

## Overview

Stitch Runner is an endless runner game where players control Forrest Gump as he runs through different themed zones. The game features obstacle avoidance, collectibles, power-ups, and a progression system.

## Core Systems

### Game Engine (`js/core/GameEngine.js`)
The GameEngine is the main coordinator for all game systems. It manages:
- Game state transitions (home, playing, paused, game over)
- Core game loop (update/render)
- Input handling (touch, mouse, keyboard)
- Collision detection between player and game objects
- Score and distance tracking

### Player (`js/core/Player.js`)
The Player class handles the character's state and physics:
- Jump and slide mechanics
- Collision detection
- Power-up activation
- Animation states
- Lives/health management

### Obstacle Manager (`js/core/ObstacleManager.js`)
The ObstacleManager generates and manages obstacles:
- Different obstacle types (low, high, slide, tall, wide)
- Zone-specific obstacle patterns
- Progressive difficulty based on distance
- Collision detection with the player

### Collectible Manager (`js/core/CollectibleManager.js`)
The CollectibleManager handles coins and chocolates:
- Spawn system for collectibles
- Line patterns for coins
- Floating animation
- Value and type management

### Power-up Manager (`js/core/PowerUpManager.js`)
The PowerUpManager manages power-ups:
- Different types (magnet, shield, speed, doubleCoins, slowTime)
- Duration management
- Visual effects and glowing
- Collection detection

### Animation Manager (`js/core/AnimationManager.js`)
The AnimationManager handles visual effects:
- Particle effects for collections and collisions
- Screen shake effects
- Color overlays and screen flashes
- Animation state management

### Game State Manager (`js/core/GameStateManager.js`)
The GameStateManager manages persistent data:
- User profile statistics
- Zone progression and unlocking
- Mission/achievement tracking
- Experience and leveling system
- Data persistence to localStorage

## Integration with Existing UI

### Home Screen Integration (`js/integration/HomeScreenIntegration.js`)
This class provides the bridge between the game engine and the existing home screen UI:

```javascript
// Initialize the game with the home screen
const gameEngine = new GameEngine(canvas);
const gameStateManager = new GameStateManager();
const homeIntegration = new HomeScreenIntegration();
homeIntegration.initialize(gameEngine, gameStateManager);
```

The integration handles:
- Transitioning between home screen and game screen
- Updating UI elements (coins, level, high score)
- Creating pause and game over overlays
- Managing game state changes

## Game Controls

- **Swipe Up / Space / Tap**: Jump over obstacles
- **Swipe Down / Down Arrow**: Slide under obstacles
- **Tap/Click on Pause Button**: Pause the game

## Game Mechanics

### Scoring System
- Distance: Points earned based on distance traveled
- Multiplier: Increases score gains (affected by collecting items without hitting obstacles)
- Coins: Collectible currency worth 5 points each
- Chocolates: Rare collectibles worth 50 points each
- Missions: Complete objectives for additional rewards

### Zones
Each zone has unique obstacles and themes:
1. **Alabama**: Green rural landscapes, starting zone
2. **Route 66**: Desert highway adventure with vehicle obstacles
3. **Football Stadium**: Neon-lit stadium with sports-themed obstacles
4. **Vietnam Jungle**: Dense tropical jungle environment

### Power-ups
- **Magnet**: Attracts nearby coins automatically
- **Shield**: Protects from obstacles for a limited time
- **Speed**: Increases running speed
- **Double Coins**: Doubles the value of collected coins
- **Slow Time**: Slows down obstacle movement

## Implementation Steps

### 1. Setting up the Game
```html
<!-- Include all necessary scripts -->
<script src="js/core/GameEngine.js"></script>
<script src="js/core/Player.js"></script>
<script src="js/core/ObstacleManager.js"></script>
<script src="js/core/CollectibleManager.js"></script>
<script src="js/core/PowerUpManager.js"></script>
<script src="js/core/AnimationManager.js"></script>
<script src="js/core/GameStateManager.js"></script>
<script src="js/systems/GameInitializer.js"></script>
<script src="js/integration/HomeScreenIntegration.js"></script>
```

### 2. Initialize the Game
```javascript
// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
    // Create canvas for game engine
    const canvas = document.createElement('canvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);
    
    // Initialize game systems
    const gameEngine = new GameEngine(canvas);
    const gameStateManager = new GameStateManager();
    
    // Create integration with UI
    const homeIntegration = new HomeScreenIntegration();
    homeIntegration.initialize(gameEngine, gameStateManager);
});
```

### 3. Starting the Game
The game starts when the player clicks the "START RUN" button on the home screen. The HomeScreenIntegration handles this automatically, but you can also start it manually:
```javascript
// Start the game manually
gameEngine.startGame();
gameStateManager.changeState('playing');
```

## Example Integration

See `game-integration-example.html` for a complete example of how to integrate the game with the home screen UI. This example shows:
- How to set up the game canvas
- How to connect the play button to start the game
- How to handle pause/resume functionality
- How to display game over results

## Customization

### Adding New Zones
To add a new zone:
1. Add the zone to the zones object in GameStateManager.js
2. Create a zone pattern in ObstacleManager.js using `createZonePattern(zoneId)`
3. Add appropriate visual assets for the zone

### Adding New Power-ups
1. Define the power-up in PowerUpManager.js
2. Add visual representation in PowerUpManager.render()
3. Implement the effect in Player.js

### Adding New Collectibles
1. Define the collectible type in CollectibleManager.js
2. Add visual representation in CollectibleManager.render()
3. Adjust scoring logic in GameEngine.checkCollisions()

## Technical Notes

- The game uses HTML5 Canvas for rendering
- Touch and mouse events are handled through a unified input system
- Game state is persisted to localStorage
- The game loop runs at 60fps using requestAnimationFrame
- Collision detection uses axis-aligned bounding boxes (AABB)

## Browser Compatibility

The game is designed to work on modern browsers with support for:
- HTML5 Canvas
- JavaScript ES6
- Touch events for mobile devices
- CSS3 for styling and effects

## Future Enhancements

Potential future features include:
- Lane switching mechanic
- More character options
- Additional zones and environments
- Leaderboards and social features
- In-game shop for character customization
- Sound effects and background music