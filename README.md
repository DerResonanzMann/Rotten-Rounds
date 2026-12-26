# Strobe Riot

![Strobe Riot](vorschau.jpg)

A 3D action game that starts in a techno club and ends up in hospitals, prisons and army bases. It runs right in your browser, on phone and PC. No install, no account.

## ▶ [Play now](https://derresonanzmann.github.io/Stobe-Riot---Claude-5.6-Game-/)

- **Endless and Tour:** survive as long as you can, or fight through six waves to the boss
- **Zombies on six maps** from small to very large: the club, a hospital, a military base, a subway station, a supermarket and a prison, indoors and out. Buy doors open, switch the power on, board up windows, get perks and guns, and take on random missions
- **They come from everywhere:** windows, holes in the walls, manholes and the ceiling, with several zombie types and boss rounds
- **Gear and kill streaks:** grenades, mines and an auto turret with 100 rounds
- **Revive your team:** if nobody helps in time you bleed out, spectate until the next round and lose your gear
- **Duel:** 1v1 or free-for-all with cover, last one standing scores, first to five wins
- **19 guns you aim yourself:** pistols, submachine guns, shotguns, rifles, machine guns and special weapons, with real firearm recordings. Start with a pistol, carry one pistol and two long guns, three with the Backline perk
- **Make your own character:** clothes, hair, hats, glasses, jewellery and backpacks, plus ten weapon skins to unlock. Everyone online sees them
- **Bots that play for themselves:** they earn points, open doors, buy guns and perks, repair windows, and join in when a mission needs them
- **19 missions, six of them for teams:** hold two switches at once, push the bass cabinet together, form a chain. Some must be done before the round ends
- **Harder with every player**, so four friends still sweat
- **Six arenas for Endless, Tour and Duel:** the club, an emergency room, a hangar, a Berlin rooftop, a supermarket at night and a scrapyard
- **Four music styles, four bosses:** Berlin techno, drum and bass, electro, rap
- **18 abilities, 6 evolutions, 3 fighters** and permanent upgrades
- **Online for up to four in every mode except Tour:** send a link or pick an open round from the server list. The party stays together between rounds
- **Smoke breaks:** grab a cigarette to shoot faster and slow enemies with the smoke, then cough
- **Always find your team:** a coloured outline you can see through walls, names, health and money, and an arrow at the screen edge
- **Top-down view**, or angled if you prefer (settings)
- **A light show driven by the music:** lamps follow the kick, hats, lead and stabs, and really light up the room
- **Portrait or landscape:** just turn your phone
- **English and German**

> ⚠️ Contains flashing lights. You can turn off the strobe in the settings.

## Controls

| | Phone | PC |
|---|---|---|
| Move | drag on the left | WASD |
| Aim and shoot | drag the crosshair, fires when the line is on an enemy | mouse, left click |
| Dash | lightning button | space |
| Reload / switch gun | buttons | R / Q or 1 to 4 |
| Buy, repair (Zombies) | white button | E |
| Grenade | grenade button | G |
| Place turret or mine | button | T |
| Overload (Endless, Tour) | yellow button | E or right click |

**Tip for iPhone:** Share → Add to Home Screen, and it opens in full screen like an app.

## Play online

*Online → Host a round → pick a mode and bots → Send invite.* Devices find each other through the free [PeerJS](https://peerjs.com) service and then play directly with each other. Set the round to *Public* and it shows up in the list of open rounds, with your name and code visible to everyone. The host needs to keep the game open. Some mobile networks block direct connections; the same Wi-Fi usually works best.

## Run it locally

```
python3 -m http.server
```

Then open http://localhost:8000. No build step: plain JavaScript, [three.js](https://threejs.org) and Web Audio.

## Deutsch

3D-Actionspiel im Technoclub, direkt im Browser, fürs Handy und den PC. Allein oder zu viert: *Online → Runde eröffnen → Einladung schicken*, und deine Freunde landen direkt in deiner Runde. Die Sprache stellst du in den Einstellungen um. Achtung: Das Spiel enthält flackerndes Licht, Strobo lässt sich abschalten.

## Credits

Built with Claude by DerResonanzMann. Music, characters and textures: see [QUELLEN.md](QUELLEN.md) for all sources and licenses.
