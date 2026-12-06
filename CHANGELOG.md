# Changelog

## 2.2.0-beta.9

- New style **Hifi rack** and new visualization **LED-spectrum (hifi)**, inspired by an 80s stereo graphic equalizer: red LED segments with peak hold and EQ sliders drawn as hardware faders (dark slot, tick marks, zero line, silver knob). The LED spectrum can also be chosen in the other styles. (#45)
- With **Live Music Assistant** the LED spectrum uses the same mono source levels as the regular spectrum (before the board settings, no separate left/right); with **Demo-animatie** it is an animation. The faders control the same `number` entities as before; no new commands and nothing changes on load.
- Twelve columns on narrow screens, sixteen on wider ones; invalid level data is ignored and the LEDs go dark when playback stops.

## 2.2.0-beta.8

- New **Muziek zoeken** section: search Music Assistant from the card with filters (all, tracks, albums, artists, playlists) and play a result now, next or at the end of the queue. Uses HA's `media_player.search_media` (response data) and `media_player.play_media` with `enqueue` on the main player, or the first configured speaker that supports searching. Only searches and plays after a click; results are validated, capped at 40, escaped and bound to the player that was searched; stale answers are ignored. (#38)

## 2.2.0-beta.7

- Use the Sendspin track sensors (Track Title, Artist, Album) of the player's device when the media player reports no metadata, so ESPHome Sendspin speakers show what is playing and online info can look it up. Main entity first, then a playing speaker; unknown/unavailable/empty values ignored; player attributes win; `auto_entities: false` disables it. (#29)

## 2.2.0-beta.6

- Find the amplifier entities of each selected speaker automatically from its Home Assistant device (`hass.entities` → `device_id`): 15 EQ bands, EQ mode, mixer, trims, CPU temperature, WiFi, fault, LED and fan, using the entity names of the Sonocotta TAS58xx ESPHome packages. Speakers picked in the visual editor get their EQ without YAML; after renaming a device the new entity IDs are found. (#27)
- Explicitly configured entities keep priority while they exist; stale IDs are replaced by the device's entities. Only entities of the same device are used and added to the allow list; ambiguous or incomplete matches are ignored. `auto_entities: false` disables discovery.
- Documentation: install and update through the Home Assistant Marketplace (2026.11, formerly HACS), including pre-release and resource path notes; new screenshots of now-playing info, named EQ profiles and the four styles.

## 2.2.0-beta.5

- Show now-playing info with album art from Home Assistant (`entity_picture`) and a YouTube search link. When the main entity has no metadata (e.g. a group), use the configured speaker that is playing. (#25)
- Optional online track info, off by default and stored per browser: first release year and album from MusicBrainz, artist summary from Wikipedia via Wikidata (Dutch, English fallback) and a Cover Art Archive cover when HA has none. Rate limited, debounced, cached, time-limited and validated; attribution shown. No requests when off.

## 2.2.0-beta.4

- Save the current 15-band EQ setting of a board as a named profile under **Mijn profielen** and apply it later with one click, also on another board with the same 15 bands. Saving sends no device commands. (#23)
- Saved profiles use the same preflight as built-in profiles (all bands available, values within each entity's range/step, stop on first failure). Same name updates, built-in names are refused, at most 24 profiles of up to 40 characters, two-step delete without browser dialogs.
- Profiles are stored per Home Assistant user via the frontend user-data API; browser storage is only a fallback when that API is unavailable. Stored data is validated on load.

## 2.2.0-beta.3

- Add a prominent Speakers beheren button at the top of the card. Open the native HA card editor directly without entering dashboard edit mode or scrolling past the equalizer.
- Keep native Save/Cancel and permission handling; opening the editor sends no dashboard saves or device commands.
- Verify legacy/current panel and section paths, unambiguous card targeting, administrator access, read-only contexts and desktop/mobile visibility.

## 2.2.0-beta.2

- Add actual screenshots of all four styles and appearance settings to the README, using synthetic demo data.
- Explain where dashboard settings live, how to preserve an existing dashboard, and how HACS displays version-specific documentation and images.
- Add a visual card editor to search/select Home Assistant speakers and choose a main player without YAML. Preserve existing amplifier EQ, mixer and diagnostic mappings.
- Capture documentation screenshots and verify editor selection/persistence events without device commands. Audio and device-service dispatch behavior is unchanged.

## 2.2.0-beta.1

- Rename public project to Multiroom Audio Dashboard; retain legacy card type, resource filename and preferences.
- Accept one or more generic Home Assistant players. Show controls according to the actual HA capabilities, including native source/sound mode, seek, power, shuffle and repeat.
- Keep explicitly configured ESPHome EQ, mixer, trims and diagnostics optional.
- Mute only the configured main entity; never assume configured speakers are group members.
- Validate service/domain, entity, capability, values, step and choice lists before dispatch; strip unrelated payload fields.
- Add issue templates, charger-style labels, dev branch, beta releases, hardware tracking, CodeQL, dependency audit, secret scanning and Dependabot.
- Document naming research and the distinction between protocol tests and real speaker verification.

## 2.1.0

- Initial four styles, independent colors, EQ presets and Music Assistant waveform source meters with CI unit/browser tests. Prototype; not released to Home Assistant automatically.
