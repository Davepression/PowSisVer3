//=============================================================================
// VisuStella MZ - Save Core
// VisuMZ_1_SaveCore.js
//=============================================================================

var Imported = Imported || {};
Imported.VisuMZ_1_SaveCore = true;

var VisuMZ = VisuMZ || {};
VisuMZ.SaveCore = VisuMZ.SaveCore || {};
VisuMZ.SaveCore.version = 1.14;

//=============================================================================
 /*:
 * @target MZ
 * @plugindesc [RPG Maker MZ] [Tier 1] [Version 1.14] [SaveCore]
 * @author VisuStella
 * @url http://www.yanfly.moe/wiki/Save_Core_VisuStella_MZ
 * @orderAfter VisuMZ_0_CoreEngine
 *
 * @help
 * ============================================================================
 * Introduction
 * ============================================================================
 *
 * The Save Core plugin adds upon the existing functionality of how saves
 * operate in RPG Maker MZ and how the Save Menu appears in-game. Control over
 * autosaves is also provided by this plugin as well as the ability to make
 * Global Switches and Variables accessible across all game saves (including
 * new games).
 *
 * Features include all (but not limited to) the following:
 * 
 * * Save file technicalities including how filenames are made and or how
 *   forage keys are labeled to distinguish games from one another.
 * * Save types (standard, slot-locked, or single) to change saving to be
 *   suited for each game type.
 * * Save confirmation window added to relay information to player on whether
 *   or not a save has been made successfully.
 * * Global Switches and Variables that span across all saves and new games.
 * * Control over how autosaves handle (their own file, save over existing
 *   files, and/or both).
 * * Plugin Commands that enable/disable autosaves and forcefully activate them
 *   or request them.
 * * Change up how the Save Menu appears with various save styles.
 * * Add descriptions and pictures to the save files.
 *
 * ============================================================================
 * Requirements
 * ============================================================================
 *
 * This plugin is made for RPG Maker MZ. This will not work in other iterations
 * of RPG Maker.
 *
 * ------ Tier 1 ------
 *
 * This plugin is a Tier 1 plugin. Place it under other plugins of lower tier
 * value on your Plugin Manager list (ie: 0, 1, 2, 3, 4, 5). This is to ensure
 * that your plugins will have the best compatibility with the rest of the
 * VisuStella MZ library.
 *
 * ============================================================================
 * Global Switches and Global Variables
 * ============================================================================
 *
 * Global Switches and Global Variables are now added into the game engine via
 * this plugin. Global Switches and Global Variables exist in the same state
 * across all save files. This means if Switch 40 is declared to be a Global
 * Switch and is turned ON, then whether you start up a new game or open a
 * different save file, Switch 40 will be in the ON state. Similar will occur
 * with Global Variables.
 *
 * ---
 *
 * <Global> Switch/Variable Name
 *
 * To declare Global Switches and/or Global Variables, insert <Global> into
 * the Switch/Variable's name. That's all there is to it. Whatever value you
 * change the Global Switch/Variable to after declaring it will be changed
 * across all saves.
 *
 * ---
 *
 * NOTE: Tagged Switches/Variables are mutually exclusive from one another.
 * You cannot tag them with <Global>, <JS>, or <Self> simultaneously.
 *
 * ============================================================================
 * Plugin Commands
 * ============================================================================
 *
 * The following are Plugin Commands that come with this plugin. They can be
 * accessed through the Plugin Command event command.
 *
 * ---
 * 
 * === Autosave Plugin Commands ===
 * 
 * ---
 *
 * Autosave: Enable/Disable
 * - Enables/disables Autosave on a local (lowest) level.
 * - Requires Database => System 1 => [x] Enable Autosave
 * - This does NOT mean it will change autosaving for other loaded game saves
 *   or new game sessions.
 * - This ONLY applies to the local session for the dev to control whether or
 *   not autosaving will occur at its usual conditions and scenarios.
 *
 *   Enable or Disable?:
 *   - Enable or disable autosave?
 *
 * ---
 *
 * Autosave: (Stage 1) Request
 * - Autosaves the game at current point if enabled.
 * - Requires Database => System 1 => [x] Enable Autosave
 * - Autosave does not go through if it is neither enabled in the database or
 *   in-game through the "Autosave: Enable/Disable" plugin command.
 * - This Plugin Command will not autosave if the player turned off "Autosave"
 *   in the Options Menu.
 *
 * ---
 *
 * Autosave: (Stage 2) Execute
 * - Executes autosaves the game at the current point.
 * - Requires Database => System 1 => [x] Enable Autosave
 * - This will require autosave to be enabled through the database, but it will
 *   ignore the "Autosave: Enable/Disable" plugin command state.
 * - This Plugin Command will not autosave if the player turned off "Autosave"
 *   in the Options Menu.
 *
 * ---
 *
 * Autosave: (Stage 3) Force
 * - Forces autosaves the game at the current point.
 * - Requires Database => System 1 => [x] Enable Autosave
 * - This will require autosave to be enabled through the database, but it will
 *   ignore the "Autosave: Enable/Disable" plugin command state.
 *
 * ---
 *
 * Save: Current Slot
 * - Process the game's current save at the current point.
 * - Must be outside of battle and on the map.
 *
 * ---
 * 
 * === Save Plugin Commands ===
 * 
 * ---
 *
 * Save: Set Description
 * - Set the description text that will appear in the save files.
 *
 *   Text:
 *   - Insert desired save description text here.
 *   - Text codes supported.
 *   - \V[x], \N[x], \P[x] are save local.
 *   - Other text codes will draw data from the currently active game.
 *
 * ---
 *
 * Save: Set Picture
 * - Set the picture that would appear in the save file.
 *
 *   Filename:
 *   - Input the filename here of the desired picture.
 *
 * ---
 *
 * ============================================================================
 * Plugin Parameters: General Save Settings
 * ============================================================================
 *
 * These are general settings pertaining to saves and the technicalities behind
 * how saves work in your game.
 *
 * ---
 *
 * General
 * 
 *   Save Style:
 *   - Select a save style for the game. Some of these options may alter other
 *     Plugin Parameter settings.
 *   - Standard: Save freely in any slot.
 *   - Slot-Locked: Select one dedicated slot at New Game.
 *   - Single: Only one slot is available for the game.
 * 
 *   Max Save Files:
 *   - Maximum number of save files for the game.
 * 
 *   Autosave Counts?:
 *   - Count the autosave file towards the max count?
 *
 * ---
 *
 * Local Mode
 * 
 *   Local Mode?:
 *   - When running the game on client, use the Local Mode of saving via files
 *     or store saves to forage keys?
 * 
 *   Filename Format:
 *   - Filename format for save files.
 *   - %1 - Save File ID
 * 
 *   Extension Format:
 *   - Filename extension format for save files.
 *   - %1 - Save Name
 *
 * ---
 *
 * Forage Key
 * 
 *   Forage Key Format:
 *   - Forage Key format when saving to memory.
 *   - %1 - Game ID, %2 - Save Name
 * 
 *   Forage Key Test:
 *   - Key used to test if saving a forage key is possible.
 *
 * ---
 *
 * Vocabulary
 * 
 *   Help: Slot-Locked:
 *   - Help description used for initial slot-locked selection.
 *
 * ---
 *
 * JavaScript
 * 
 *   JS: On Save Success:
 *   - Code to perform when a save is successful.
 * 
 *   JS: On Save Failure:
 *   - Code to perform when a save has failed.
 * 
 *   JS: On Load Success:
 *   - Code to perform when a load is successful.
 * 
 *   JS: On Load Failure:
 *   - Code to perform when a load has failed.
 *
 * ---
 *
 * ============================================================================
 * Plugin Parameters: Save Confirm Window Settings
 * ============================================================================
 *
 * The Save Confirmation Window is a new feature added through this plugin.
 * It gives the player visual feedback letting the player know that a save is
 * successful or not.
 *
 * ---
 *
 * General
 * 
 *   Enable Window?:
 *   - Enable the Save Confirmation Window?
 * 
 *   Pop Up Duration:
 *   - How long should the window be open for before closing?
 *   - Insert the time in milliseconds.
 * 
 *   JS: X, Y, W, H:
 *   - Code used to determine the dimensions of the Save Confirmation Window.
 *
 * ---
 *
 * Vocabulary
 * 
 *   Pop Up: Save Success:
 *   - Text used for a "Save Success" message popup.
 *   - Text codes are allowed.
 * 
 *   Pop Up: Save Failure:
 *   - Text used for a "Save Failure" message popup.
 *   - Text codes are allowed.
 * 
 *   Pop Up: Load Failure:
 *   - Text used for a "Load Failure" message popup.
 *   - Text codes are allowed.
 *
 * ---
 *
 * ============================================================================
 * Plugin Parameters: Autosave Settings
 * ============================================================================
 *
 * These settings adjust how autosaves work in your game project. The settings
 * will encompass the original autosave settings made by RPG Maker MZ as well
 * as new settings added through this plugin.
 *
 * ---
 *
 * General
 * 
 *   Autosave Type:
 *   - Select autosave type.
 *   - Requires Database => System 1 => [x] Enable Autosave
 *   - Autosave File: Dedicated save file for autosaves.
 *   - Current File: Overwrites the current save file.
 *   - Autosave File + Current File: Both of the above.
 *
 * ---
 *
 * Requests
 * 
 *   Requires Save Enable?:
 *   - Autosave requests require Saving to be enabled?
 * 
 *   Request after Battle?:
 *   - Requests an autosave after battle?
 * 
 *   Request on Transfer?:
 *   - Requests an autosave after a map transfer?
 * 
 *   Request on Menu Open?:
 *   - Requests an autosave after opening the main menu?
 * 
 *   Request on Menu Exit?:
 *   - Requests an autosave after exiting the main menu?
 *
 * ---
 *
 * JavaScript
 * 
 *   JS: On Success:
 *   - Code to perform when an autosave is successful.
 * 
 *   JS: On Failure:
 *   - Code to perform when an autosave has failed.
 *
 * ---
 *
 * ============================================================================
 * Plugin Parameters: Autosave Confirm Window Settings
 * ============================================================================
 *
 * The Autosave Confirmation Window is a new feature added by this plugin to
 * notify the player whenever autosaving occurs.
 *
 * ---
 *
 * General
 * 
 *   Enable Window?:
 *   - Enable the Autoave Confirmation Window?
 * 
 *   Pop Up Duration:
 *   - How long should the window be open for before closing?
 *   - Insert the time in milliseconds.
 * 
 *   Screen Position:
 *   - Where does this window appear on the screen?
 *   - Lower Left
 *   - Lower Center
 *   - Lower Right
 *   - Middle Left
 *   - Middle Center
 *   - Middle Right
 *   - Upper Left
 *   - Upper Center
 *   - Upper Right
 *
 * ---
 *
 * Vocabulary
 * 
 *   Pop Up: Save Success:
 *   - Text used for an "Autosave Success" message popup.
 *   - Text codes are allowed
 * 
 *   Pop Up: Save Failure:
 *   - Text used for an "Autosave Failure" message popup.
 *   - Text codes are allowed.
 *
 * ---
 *
 * ============================================================================
 * Plugin Parameters: Autosave Options Settings
 * ============================================================================
 *
 * This plugin adds the "Autosave" option to the Options menu, allowing players
 * to decide if they want autosave enabled or not. This feature can be disabled
 * as well, to better suit games. If the "Autosave" option is turned off by the
 * player, then any Autosave requests and executions.
 *
 * ---
 *
 * Autosave Options
 * 
 *   Add Option?:
 *   - Add the 'Autosave' option to the Options menu?
 * 
 *   Adjust Window Height:
 *   - Automatically adjust the options window height?
 * 
 *   Option Name:
 *   - Command name of the option.
 *
 *   Default Value:
 *   - Determine the default value of this option.
 *
 * ---
 *
 * ============================================================================
 * Plugin Parameters: Actor Graphic Settings
 * ============================================================================
 *
 * This Plugin Parameter lets you select which graphic to use for displaying
 * the actor party found inside the save menu.
 *
 * ---
 *
 * Actor Graphic
 * 
 *   None:
 *   - Don't display any actors.
 * 
 *   Face:
 *   - Display the face graphics for the actors.
 * 
 *   Map Sprite:
 *   - Display the sprite graphics for the actors.
 * 
 *   Sideview Battler:
 *   - Display the SV Battler graphics for the actors.
 *   - Note: If you have an existing save made before this plugin was
 *     installed, you may need to save over the existing ones to see the
 *     Sideview Battler graphics.
 *
 * ---
 *
 * ============================================================================
 * Plugin Parameters: Save Menu Styles
 * ============================================================================
 *
 * Save Menu Styles affect how the save files themselves appear to the player,
 * as long horizontal lists, vertical columns, small boxes, or a large file.
 *
 * ---
 *
 * Save Menu Styles
 * 
 *   List:
 *   - Save files stretch horizontally across the screen.
 *   - Save files are listed as rows.
 * 
 *   Vertical:
 *   - Save files are stretched vertically across the screen.
 *   - Save files are depicted as columns.
 * 
 *   Box:
 *   - Save files are small boxes shown on the screen.
 *   - Save files are sign in both rows and columns.
 * 
 *   Large:
 *   - Save files take up the whole screen.
 *
 * ---
 *
 * ============================================================================
 * Plugin Parameters: Style Settings
 * ============================================================================
 *
 * These settings allow you, the game dev, to manipulate how the save styles
 * appear in-game if they're not to your liking. JavaScript familiarity is a
 * must to adjust them.
 *
 * ---
 *
 * General
 * 
 *   Latest Text:
 *   - Text used to depict latest save file.
 *   - The "NEW!" text will not appear on auto save slots. This is intentional.
 * 
 *   Latest Color:
 *   - Use #rrggbb for custom colors or regular numbers for text colors from
 *     the Window Skin.
 * 
 *   Sprite Width:
 *   - Pixel width of map sprites when drawn in the Save Menu.
 * 
 *   SV Battler Width:
 *   - Pixel width of sv battlers when drawn in the Save Menu.
 *
 *   JS: Save Display Info:
 *   - Code that, upon saving, determines which info is quickly stored
 *     for displaying.
 *
 * ---
 *
 * List Style
 * Vertical Style
 * Box Style
 * Large Style
 * 
 *   Rows:
 *   - Number of rows for this style.
 * 
 *   Columns:
 *   - Number of column for this style.
 * 
 *   JS: Draw Contents:
 *   - Code on how to draw the contents for this style.
 * 
 *   JS: Draw File Data:
 *   - Code on how to draw the file data for this style.
 *
 * ---
 *
 * ============================================================================
 * Terms of Use
 * ============================================================================
 *
 * 1. These plugins may be used in free or commercial games provided that they
 * have been acquired through legitimate means at VisuStella.com and/or any
 * other official approved VisuStella sources. Exceptions and special
 * circumstances that may prohibit usage will be listed on VisuStella.com.
 * 
 * 2. All of the listed coders found in the Credits section of this plugin must
 * be given credit in your games or credited as a collective under the name:
 * "VisuStella".
 * 
 * 3. You may edit the source code to suit your needs, so long as you do not
 * claim the source code belongs to you. VisuStella also does not take
 * responsibility for the plugin if any changes have been made to the plugin's
 * code, nor does VisuStella take responsibility for user-provided custom code
 * used for custom control effects including advanced JavaScript notetags
 * and/or plugin parameters that allow custom JavaScript code.
 * 
 * 4. You may NOT redistribute these plugins nor take code from this plugin to
 * use as your own. These plugins and their code are only to be downloaded from
 * VisuStella.com and other official/approved VisuStella sources. A list of
 * official/approved sources can also be found on VisuStella.com.
 *
 * 5. VisuStella is not responsible for problems found in your game due to
 * unintended usage, incompatibility problems with plugins outside of the
 * VisuStella MZ library, plugin versions that aren't up to date, nor
 * responsible for the proper working of compatibility patches made by any
 * third parties. VisuStella is not responsible for errors caused by any
 * user-provided custom code used for custom control effects including advanced
 * JavaScript notetags and/or plugin parameters that allow JavaScript code.
 *
 * 6. If a compatibility patch needs to be made through a third party that is
 * unaffiliated with VisuStella that involves using code from the VisuStella MZ
 * library, contact must be made with a member from VisuStella and have it
 * approved. The patch would be placed on VisuStella.com as a free download
 * to the public. Such patches cannot be sold for monetary gain, including
 * commissions, crowdfunding, and/or donations.
 *
 * ============================================================================
 * Credits
 * ============================================================================
 * 
 * If you are using this plugin, credit the following people in your game:
 * 
 * Team VisuStella
 * * Yanfly
 * * Arisu
 * * Olivia
 * * Irina
 *
 * ============================================================================
 * Changelog
 * ============================================================================
 * 
 * Version 1.14: February 20, 2025
 * * Feature Update!
 * ** Whenever the background picture is now snapped for a screenshot (usually
 *    for a menu), the autosave confirmation window will no longer be included
 *    in it if the player reenters a menu immediately after going to map scene.
 *    Update made by Irina.
 * 
 * Version 1.13: August 29, 2024
 * * Bug Fixes!
 * ** Fixed a bug where single-mode save games would freeze after executed
 *    event movements made by Events & Movement Core. Fix made by Arisu.
 * ** Fixed a bug where if the main menu is skipped, face graphics won't be
 *    loaded in time for the save or load menu. Fix made by Arisu.
 * ** Fixed a bug where the pop up duration of the autosave confirmation text
 *    was using the pop up duration of the save menu confirmation.
 * 
 * Version 1.12: December 14, 2023
 * * Documentation Update!
 * ** Updated Plugin Command "Autosave: Enable/Disable" description for clarity
 * *** Enables/disables Autosave on a local (lowest) level.
 * ** Added extra text in the Plugin Commands help section for the Command:
 *    "Autosave: Enable/Disable":
 * *** This does NOT mean it will change autosaving for other loaded game saves
 *     or new game sessions.
 * *** This ONLY applies to the local session for the dev to control whether or
 *     not autosaving will occur at its usual conditions and scenarios.
 * 
 * Version 1.11: September 14, 2023
 * * Bug Fixes!
 * ** Fixed a bug where there is not a soft fade in after using the single slot
 *    loading screen from the VisuMZ Save Core. Fix made by Olivia.
 * 
 * Version 1.10: June 15, 2023
 * * Bug Fixes!
 * ** Fixed a rare bug that prevents plugin commands from saving in the current
 *    save slot upon certain types of loading. Fix made by Arisu.
 * 
 * Version 1.09: February 10, 2022
 * * Optimization Update!
 * ** Plugin should run more optimized.
 * 
 * Version 1.08: December 16, 2021
 * * Bug Fixes!
 * ** Fixed default Plugin Parameters where the Autosave option was not
 *    properly working without the Options Core. Fix made by Olivia.
 * * Documentation Update!
 * ** Added further documentation on "Plugin Parameters: Style Settings"
 * ** Removal of "Start Enabled?" setting.
 * *** The "NEW!" text will not appear on auto save slots. This is intentional.
 * * Feature Update!
 * ** Plugin Parameter > Auto Save Settings > Start Enabled? is now removed.
 * *** This is due to it going against what RPG Maker MZ is supposed to behave
 *     like, causing potential misunderstandings when other autosave related
 *     features are utilized. Update made by Olivia.
 * 
 * Version 1.07: October 14, 2021
 * * Bug Fixes!
 * ** Fixed bugs caused by Core Engine's digit grouping that would make dates
 *    appear incorrectly. Fix made by Olivia.
 * 
 * Version 1.06: July 16, 2021
 * * Compatibility Update!
 * ** Compatibility update with Party System's max member change to fit a non-
 *    default amount of party members inside of the window. Update by Irina.
 * 
 * Version 1.05: May 14, 2021
 * * Feature Update!
 * ** Confirmation windows now have rounded coordinates to prevent distortions.
 *    Update made by Arisu.
 * 
 * Version 1.04: March 12, 2021
 * * Bug Fixes!
 * ** Fixed a bug where using the Plugin Command to save the current slot would
 *    not reload properly if the audio file BGM was not synched. Fix made by
 *    Arisu.
 * 
 * Version 1.03: November 29, 2020
 * * Bug Fixes!
 * ** Displayed month should now show the correct numeric value.
 *    Fix made by Arisu.
 * 
 * Version 1.02: September 13, 2020
 * * Compatibility Update!
 * ** Better compatibility for SV Actor graphics.
 * * Documentation Update!
 * ** The Plugin Command 'Save: Set Description' now has updated documentation
 *    for the text codes that are parsed on the local level.
 * * Feature Update!
 * ** The Plugin Command 'Save: Set Description' will now parse text code
 *    data for \V[x], \N[x], \P[x] on a local save file level. Feature updated
 *    by Yanfly.
 * 
 * Version 1.01: September 6, 2020
 * * Bug Fixes!
 * ** Disabling confirmation windows no longer cause crashes.
 *    Fix made by Yanfly.
 * ** Plugin Commands for for setting descriptions and save images work despite
 *    save settings found in the database. Fix made by Yanfly.
 * ** Save Core no longer crashes when going to the Save/Load scenes without
 *    the Core Engine enabled.
 * ** Single and Locked save styles no longer crash the game when loading.
 *    Fix made by Olivia.
 *
 * Version 1.00: August 20, 2020
 * * Finished Plugin!
 *
 * ============================================================================
 * End of Helpfile
 * ============================================================================
 *
 * @ --------------------------------------------------------------------------
 *
 * @command Separator_Begin
 * @text -
 * @desc -
 *
 * @ --------------------------------------------------------------------------
 *
 * @command AutosaveEnable
 * @text Autosave: Enable/Disable
 * @desc Requires Enables/disables Autosave on a local (lowest) level.
 * Requires Database => System 1 => [x] Enable Autosave
 *
 * @arg Enable:eval
 * @text Enable or Disable?
 * @type boolean
 * @on Enable
 * @off Disable
 * @desc Enable or disable autosave?
 * @default true
 *
 * @ --------------------------------------------------------------------------
 *
 * @command AutosaveRequest
 * @text Autosave: (Stage 1) Request
 * @desc Autosaves the game at current point if enabled.
 * Requires Database => System 1 => [x] Enable Autosave
 *
 * @ --------------------------------------------------------------------------
 *
 * @command AutosaveExecute
 * @text Autosave: (Stage 2) Execute
 * @desc Executes autosaves the game at the current point.
 * Requires Database => System 1 => [x] Enable Autosave
 *
 * @ --------------------------------------------------------------------------
 *
 * @command AutosaveForce
 * @text Autosave: (Stage 3) Force
 * @desc Force autosaves the game at the current point.
 * Requires Database => System 1 => [x] Enable Autosave
 *
 * @ --------------------------------------------------------------------------
 *
 * @command Separator_Save
 * @text -
 * @desc -
 *
 * @ --------------------------------------------------------------------------
 *
 * @command SaveCurrentSlot
 * @text Save: Current Slot
 * @desc Process the game's current save at the current point.
 * Must be outside of battle and on the map.
 *
 * @ --------------------------------------------------------------------------
 *
 * @command SaveDescription
 * @text Save: Set Description
 * @desc Set the description text that will appear in the save files.
 *
 * @arg Text:str
 * @text Text
 * @desc Insert desired save description text here. 
 * Text codes supported. \V[x], \N[x], \P[x] are save local.
 * @default Text
 *
 * @ --------------------------------------------------------------------------
 *
 * @command SavePicture
 * @text Save: Set Picture
 * @desc Set the picture that would appear in the save file.
 *
 * @arg Filename:str
 * @text Filename
 * @type file
 * @dir img/pictures/
 * @desc Input the filename here of the desired picture.
 * @default 
 *
 * @ --------------------------------------------------------------------------
 *
 * @command Separator_End
 * @text -
 * @desc -
 *
 * @ --------------------------------------------------------------------------
 *
 * @ ==========================================================================
 * @ Plugin Parameters
 * @ ==========================================================================
 *
 * @param BreakHead
 * @text --------------------------
 * @default ----------------------------------
 *
 * @param SaveCore
 * @default Plugin Parameters
 *
 * @param ATTENTION
 * @default READ THE HELP FILE
 *
 * @param BreakSettings
 * @text --------------------------
 * @default ----------------------------------
 *
 * @param Save:struct
 * @text Save Settings
 * @type struct<Save>
 * @desc General save settings pertaining to the game.
 * @default {"General":"","SaveStyle:str":"standard","MaxSaveFiles:num":"20","AutosaveMaxCount:eval":"false","LocalMode":"","LocalMode:eval":"true","FilenameFmt:str":"file%1","ExtensionFmt:str":"%1.rmmzsave","ForageKey":"","KeyFmt:str":"rmmzsave.%1.%2","TestKey:str":"rmmzsave.test","Vocabulary":"","VocabLockedSaveSlot:str":"Pick a file to start a new game.","JavaScript":"","OnSaveSuccessJS:func":"\"// Declare Constants\\nconst scene = this;\\n\\n// Actions\\n\"","OnSaveFailureJS:func":"\"// Declare Constants\\nconst scene = this;\\n\\n// Actions\\n\"","OnLoadSuccessJS:func":"\"// Declare Constants\\nconst scene = this;\\n\\n// Actions\\n\"","OnLoadFailureJS:func":"\"// Declare Constants\\nconst scene = this;\\n\\n// Actions\\n\""}
 *
 * @param SaveConfirm:struct
 * @text Confirm Window
 * @parent Save:struct
 * @type struct<SaveConfirm>
 * @desc Settings regarding the Save Confirmation Window.
 * @default {"General":"","Enable:eval":"true","Duration:num":"1000","ConfirmRect:func":"\"const width = Graphics.boxWidth / 2;\\nconst height = this.calcWindowHeight(1, false);\\nconst x = (Graphics.width - width) / 2;\\nconst y = (Graphics.height - height) / 2;\\nreturn new Rectangle(x, y, width, height);\"","Vocabulary":"","VocabSaveSuccess:str":"Save Successful!","VocabSaveFailure:str":"Could not save!","VocabLoadFailure:str":"Could not load save file!"}
 *
 * @param Autosave:struct
 * @text Autoave Settings
 * @type struct<Autosave>
 * @desc Game settings related to autosave.
 * @default {"General":"","AutosaveType:str":"file0","StartEnabled:eval":"true","Requests":"","RequestsRequireSaveEnable:eval":"true","AfterBattle:eval":"true","AfterTransfer:eval":"true","AfterMenuCall:eval":"true","AfterExitMenu:eval":"true","JavaScript":"","OnAutosaveSuccessJS:func":"\"// Declare Constants\\nconst scene = this;\\n\\n// Actions\\n\"","OnAutosaveFailureJS:func":"\"// Declare Constants\\nconst scene = this;\\n\\n// Actions\\n\""}
 *
 * @param AutosaveConfirm:struct
 * @text Confirm Window
 * @parent Autosave:struct
 * @type struct<AutosaveConfirm>
 * @desc Settings regarding the Autosave Confirmation Window.
 * @default {"General":"","Enable:eval":"true","Duration:num":"1000","ScreenPosition:str":"lower right","Vocabulary":"","VocabAutosaveSuccess:str":"\\I[193]Autosaved!","VocabAutosaveFailure:str":"\\I[194]Autosave failed!"}
 *
 * @param AutosaveOption:struct
 * @text Options Settings
 * @parent Autosave:struct
 * @type struct<AutosaveOption>
 * @desc Options Menu settings regarding Autosave.
 * @default {"AddOption:eval":"true","AdjustRect:eval":"true","Name:str":"Autosave","Default:eval":"true"}
 *
 * @param StyleBreak
 * @text --------------------------
 * @default ----------------------------------
 *
 * @param ActorGraphic:str
 * @text Actor Graphic
 * @type select
 * @option None
 * @value none
 * @option Face
 * @value face
 * @option Map Sprite
 * @value sprite
 * @option Sideview Battler
 * @value svbattler
 * @desc Choose how the actor graphics appear in save menus.
 * @default face
 *
 * @param SaveMenuStyle:str
 * @text Save Menu Style
 * @type select
 * @option List
 * @value list
 * @option Vertical
 * @value vertical
 * @option Box
 * @value box
 * @option Large
 * @value large
 * @desc Choose what kind of style to use for the Save Menu.
 * @default box
 *
 * @param SaveMenu:struct
 * @text Style Settings
 * @parent SaveMenuStyle:str
 * @type struct<SaveMenu>
 * @desc Settings regarding the individual Save Menu styles.
 * @default {"General":"","LatestText:str":"NEW!","LatestColor:str":"#f49ac1","SpriteWidth:num":"48","SvBattlerWidth:num":"64","MakeSavefileInfoJS:func":"\"// Declare Constants\\nconst info = arguments[0];\\n\\n// Store Displayed Save Data\\ninfo.gold = $gameParty.gold();\\ninfo.svbattlers = $gameParty.svbattlersForSaveFile();\\ninfo.description = $gameSystem.getSaveDescription() || '';\\ninfo.picture = $gameSystem.getSavePicture() || '';\\n\\n// Return Save Info\\nreturn info;\"","List":"","ListRows:num":"4","ListCols:num":"1","ListContentsJS:func":"\"// Declare Variables\\nconst info = arguments[0];\\nconst rect = arguments[1];\\nconst lineHeight = this.lineHeight();\\nconst padding = this.itemPadding();\\nconst c1 = ColorManager.dimColor1();\\nconst c2 = ColorManager.dimColor2();\\n\\n// Draw Actors\\nconst minimumScale = true;\\nthis.drawCenteredPicture(info.picture, rect.x, rect.y, rect.width, rect.height, minimumScale);\\nlet ch = rect.height;\\nif (this.actorStyle() === 'sprite') {\\n    ch -= lineHeight - 8;\\n} else if (this.actorStyle() === 'svbattler') {\\n    ch -= lineHeight - 12;\\n}\\nthis.drawActors(info, rect.x + padding, rect.y, rect.width - padding * 2, ch);\\n\\n// Draw Gradients\\nthis.contents.gradientFillRect(rect.x, rect.y, rect.width, lineHeight, c2, c1, true);\\nif (info.gold || info.description) {\\n    const gy = rect.y + rect.height - lineHeight;\\n    this.contents.gradientFillRect(rect.x, gy, rect.width, lineHeight, c1, c2, true);\\n}\\n\\n// Draw Data\\nthis.contents.fontSize = 18;\\ny = rect.y;\\nthis.drawPlaytime(info, rect.x + padding, y, rect.width - padding * 2, 'right');\\nthis.drawTimestamp(info, rect.x + padding, y, rect.width - padding * 2, 'center');\\ny = rect.y + rect.height - lineHeight;\\nif (info.gold) {\\n    this.drawCurrency(info, rect.x + padding, y, rect.width - padding * 2);\\n}\\n\\n// Draw Description\\ny = rect.y + rect.height - lineHeight;\\nthis.drawDescription(info, rect.x + padding, y, rect.width - padding * 2, 'left');\"","ListFileDataJS:func":"\"// Declare Constants\\nconst savefileId = arguments[0];\\nconst rect = arguments[1];\\nconst lineHeight = this.lineHeight();\\nconst padding = this.itemPadding();\\nconst y2 = rect.y + ((rect.height - lineHeight) / 2);\\n\\n// Draw File Data\\nthis.drawTitle(savefileId, rect.x + padding, rect.y);\\nthis.drawLatestMarker(savefileId, rect.x + padding, y2);\"","Vertical":"","VertRows:num":"1","VertCols:num":"3","VertContentsJS:func":"\"// Declare Variables\\nconst info = arguments[0];\\nconst rect = arguments[1];\\nconst lineHeight = this.lineHeight();\\nconst padding = this.itemPadding();\\nconst c1 = ColorManager.dimColor1();\\nconst c2 = ColorManager.dimColor2();\\n\\n// Draw Actors\\nconst minimumScale = true;\\nthis.drawCenteredPicture(info.picture, rect.x, rect.y, rect.width, rect.height, minimumScale);\\nconst ch = this.actorStyle() === 'face' ? ImageManager.faceHeight : ImageManager.saveMenuSvBattlerWidth;\\nconst cy = rect.y + ((rect.height - ch) / 2);\\nthis.drawActors(info, rect.x + padding, cy, rect.width - padding * 2, ch);\\n\\n// Draw Gradients\\nthis.contents.gradientFillRect(rect.x, rect.y, rect.width, lineHeight, c2, c1, true);\\nconst gy = rect.y + rect.height - lineHeight * 2;\\nthis.contents.gradientFillRect(rect.x, gy, rect.width, lineHeight * 2, c1, c2, true);\\n\\n// Draw Description\\ny = rect.y + lineHeight * 2;\\nthis.setWordWrap(true);\\nthis.drawDescription(info, rect.x + padding, y, rect.width - padding * 2, 'left');\\nthis.resetWordWrap(false);\\n\\n// Draw Data\\nthis.contents.fontSize = 18;\\ny = rect.y + rect.height - lineHeight;\\nthis.drawTimestamp(info, rect.x + padding, y, rect.width - padding * 2, 'center');\\ny -= lineHeight;\\nthis.drawPlaytime(info, rect.x + padding, y, rect.width - padding * 2, 'center');\\nif (info.gold) {\\n    y -= lineHeight;\\n    this.drawCurrency(info, rect.x + padding, y, rect.width - padding * 2);\\n}\"","VertFileDataJS:func":"\"// Declare Constants\\nconst savefileId = arguments[0];\\nconst rect = arguments[1];\\nconst lineHeight = this.lineHeight();\\nconst padding = this.itemPadding();\\n\\n// Draw File Data\\nthis.drawTitle(savefileId, rect.x + padding, rect.y);\\nconst x2 = rect.x + rect.width - padding - this.textWidth(TextManager.latestSave);\\nthis.drawLatestMarker(savefileId, x2, rect.y);\"","Box":"","BoxRows:num":"2","BoxCols:num":"3","BoxContentsJS:func":"\"// Declare Variables\\nconst info = arguments[0];\\nconst rect = arguments[1];\\nconst lineHeight = this.lineHeight();\\nconst padding = this.itemPadding();\\nconst c1 = ColorManager.dimColor1();\\nconst c2 = ColorManager.dimColor2();\\n\\n// Draw Actors\\nconst minimumScale = false;\\nthis.drawCenteredPicture(info.picture, rect.x, rect.y, rect.width, rect.height, minimumScale);\\nconst rh = rect.height - lineHeight * 3;\\nconst ch = ImageManager.faceHeight;\\nconst cy = rect.y + ((rh - ch) / 2) + lineHeight;\\nthis.drawActors(info, rect.x + 1, cy, rect.width - 2, ch);\\n\\n// Draw Gradients\\nthis.contents.gradientFillRect(rect.x, rect.y, rect.width, lineHeight, c2, c1, true);\\nconst gy = rect.y + rect.height - lineHeight * 2;\\nthis.contents.gradientFillRect(rect.x, gy, rect.width, lineHeight * 2, c1, c2, true);\\n\\n// Draw Data\\nthis.contents.fontSize = 18;\\ny = rect.y + lineHeight;\\nthis.contents.gradientFillRect(rect.x, y, rect.width, lineHeight, c2, c1, false);\\nthis.drawTimestamp(info, rect.x + padding, y, rect.width - padding * 2, 'right');\\ny += lineHeight;\\nconst hw = rect.width / 2;\\nthis.contents.gradientFillRect(rect.x + hw, y, hw, lineHeight, c2, c1, false);\\nthis.drawPlaytime(info, rect.x + padding, y, rect.width - padding * 2, 'right');\\nif (info.gold) {\\n    // Ignore drawing gold in this style\\n    // y = rect.y + rect.height - lineHeight * 3;\\n    // this.drawCurrency(info, rect.x + padding, y, rect.width - padding * 2);\\n}\\n\\n// Draw Description\\ny = rect.y + rect.height - lineHeight * 2;\\nthis.setWordWrap(true);\\nthis.drawDescription(info, rect.x + padding, y, rect.width - padding * 2, 'left');\\nthis.resetWordWrap(false);\"","BoxFileDataJS:func":"\"// Declare Constants\\nconst savefileId = arguments[0];\\nconst rect = arguments[1];\\nconst lineHeight = this.lineHeight();\\nconst padding = this.itemPadding();\\n\\n// Draw File Data\\nthis.drawTitle(savefileId, rect.x + padding, rect.y);\\nconst x2 = rect.x + rect.width - padding - this.textWidth(TextManager.latestSave);\\nthis.drawLatestMarker(savefileId, x2, rect.y);\"","Large":"","LargeRows:num":"1","LargeCols:num":"1","LargeContentsJS:func":"\"// Declare Variables\\nconst info = arguments[0];\\nconst rect = arguments[1];\\nconst lineHeight = this.lineHeight();\\nconst padding = this.itemPadding();\\nconst c1 = ColorManager.dimColor1();\\nconst c2 = ColorManager.dimColor2();\\n\\n// Draw Actors\\nconst minimumScale = false;\\nthis.drawCenteredPicture(info.picture, rect.x, rect.y, rect.width, rect.height, minimumScale);\\nconst ch = this.actorStyle() === 'face' ? ImageManager.faceHeight : ImageManager.saveMenuSvBattlerWidth;\\nconst cy = rect.y + ((rect.height - ch) / 2);\\nthis.drawActors(info, rect.x + padding, cy, rect.width - padding * 2, ch);\\n\\n// Draw Gradients\\nthis.contents.gradientFillRect(rect.x, rect.y, rect.width, lineHeight, c2, c1, true);\\nconst gy = rect.y + rect.height - lineHeight;\\nthis.contents.gradientFillRect(rect.x, gy, rect.width, lineHeight, c1, c2, true);\\n\\n// Draw Description\\ny = rect.y + lineHeight * 1.5;\\nthis.setWordWrap(true);\\nthis.drawDescription(info, rect.x + padding * 4, y, rect.width - padding * 8, 'left');\\nthis.resetWordWrap(false);\\n\\n// Draw Data\\nthis.contents.fontSize = 18;\\nthis.drawTimestamp(info, rect.x + padding, rect.y, rect.width - padding * 2, 'center');\\ny = rect.y + rect.height - lineHeight;\\nthis.drawPlaytime(info, rect.x + padding, y, rect.width - padding * 2, 'center');\\nif (info.gold) {\\n    this.drawCurrency(info, rect.x + padding, y, rect.width - padding * 2);\\n}\"","LargeFileDataJS:func":"\"// Declare Constants\\nconst savefileId = arguments[0];\\nconst rect = arguments[1];\\nconst lineHeight = this.lineHeight();\\nconst padding = this.itemPadding();\\n\\n// Draw File Data\\nthis.drawTitle(savefileId, rect.x + padding, rect.y);\\nconst x2 = rect.x + rect.width - padding - this.textWidth(TextManager.latestSave);\\nthis.drawLatestMarker(savefileId, x2, rect.y);\""}
 *
 * @param BreakEnd1
 * @text --------------------------
 * @default ----------------------------------
 *
 * @param End Of
 * @default Plugin Parameters
 *
 * @param BreakEnd2
 * @text --------------------------
 * @default ----------------------------------
 *
 */
/* ----------------------------------------------------------------------------
 * General Save Settings
 * ----------------------------------------------------------------------------
 */
/*~struct~Save:
 *
 * @param General
 *
 * @param SaveStyle:str
 * @text Save Style
 * @parent General
 * @type select
 * @option Standard: Save freely in any slot.
 * @value standard
 * @option Slot-Locked: Select one dedicated slot at New Game.
 * @value locked
 * @option Single: Only one slot is available for the game.
 * @value single
 * @desc Select a save style for the game. Some of these options
 * may alter other Plugin Parameter settings.
 * @default standard
 *
 * @param MaxSaveFiles:num
 * @text Max Save Files
 * @parent General
 * @desc Maximum number of save files for the game.
 * @default 20
 *
 * @param AutosaveMaxCount:eval
 * @text Autosave Counts?
 * @parent General
 * @type boolean
 * @on Counts Towards Max
 * @off Doesn't Count
 * @desc Count the autosave file towards the max count?
 * @default false
 *
 * @param LocalMode
 * @text Local Mode
 *
 * @param LocalMode:eval
 * @text Local Mode?
 * @parent LocalMode
 * @type boolean
 * @on Local File
 * @off Forage Key
 * @desc When running the game on client, use the Local Mode of
 * saving via files or store saves to forage keys?
 * @default true
 *
 * @param FilenameFmt:str
 * @text Filename Format
 * @parent LocalMode
 * @desc Filename format for save files.
 * %1 - Save File ID
 * @default file%1
 *
 * @param ExtensionFmt:str
 * @text Extension Format
 * @parent LocalMode
 * @desc Filename extension format for save files.
 * %1 - Save Name
 * @default %1.rmmzsave
 *
 * @param ForageKey
 * @text Forage Key
 *
 * @param KeyFmt:str
 * @text Forage Key Format
 * @parent ForageKey
 * @desc Forage Key format when saving to memory.
 * %1 - Game ID, %2 - Save Name
 * @default rmmzsave.%1.%2
 *
 * @param TestKey:str
 * @text Forage Key Test
 * @parent ForageKey
 * @desc Key used to test if saving a forage key is possible.
 * @default rmmzsave.test
 *
 * @param Vocabulary
 *
 * @param VocabLockedSaveSlot:str
 * @text Help: Slot-Locked
 * @parent Vocabulary
 * @desc Help description used for initial slot-locked selection.
 * @default Pick a file to start a new game.
 *
 * @param JavaScript
 *
 * @param OnSaveSuccessJS:func
 * @text JS: On Save Success
 * @parent JavaScript
 * @type note
 * @desc Code to perform when a save is successful.
 * @default "// Declare Constants\nconst scene = this;\n\n// Actions\n"
 *
 * @param OnSaveFailureJS:func
 * @text JS: On Save Failure
 * @parent JavaScript
 * @type note
 * @desc Code to perform when a save has failed.
 * @default "// Declare Constants\nconst scene = this;\n\n// Actions\n"
 *
 * @param OnLoadSuccessJS:func
 * @text JS: On Load Success
 * @parent JavaScript
 * @type note
 * @desc Code to perform when a load is successful.
 * @default "// Declare Constants\nconst scene = this;\n\n// Actions\n"
 *
 * @param OnLoadFailureJS:func
 * @text JS: On Load Failure
 * @parent JavaScript
 * @type note
 * @desc Code to perform when a load has failed.
 * @default "// Declare Constants\nconst scene = this;\n\n// Actions\n"
 *
 */
/* ----------------------------------------------------------------------------
 * Save Confirm Window Settings
 * ----------------------------------------------------------------------------
 */
/*~struct~SaveConfirm:
 *
 * @param General
 *
 * @param Enable:eval
 * @text Enable Window?
 * @parent General
 * @type boolean
 * @on Enable
 * @off Don't
 * @desc Enable the Save Confirmation Window?
 * @default true
 *
 * @param Duration:num
 * @text Pop Up Duration
 * @parent General
 * @type number
 * @min 1
 * @desc How long should the window be open for before closing?
 * Insert the time in milliseconds.
 * @default 1000
 *
 * @param ConfirmRect:func
 * @text JS: X, Y, W, H
 * @parent General
 * @type note
 * @desc Code used to determine the dimensions of the 
 * Save Confirmation Window.
 * @default "const width = Graphics.boxWidth / 2;\nconst height = this.calcWindowHeight(1, false);\nconst x = (Graphics.width - width) / 2;\nconst y = (Graphics.height - height) / 2;\nreturn new Rectangle(x, y, width, height);"
 *
 * @param Vocabulary
 *
 * @param VocabSaveSuccess:str
 * @text Pop Up: Save Success
 * @parent Vocabulary
 * @desc Text used for a "Save Success" message popup.
 * Text codes are allowed.
 * @default Save Successful!
 *
 * @param VocabSaveFailure:str
 * @text Pop Up: Save Failure
 * @parent Vocabulary
 * @desc Text used for a "Save Failure" message popup.
 * Text codes are allowed.
 * @default Could not save!
 *
 * @param VocabLoadFailure:str
 * @text Pop Up: Load Failure
 * @parent Vocabulary
 * @desc Text used for a "Load Failure" message popup.
 * Text codes are allowed.
 * @default Could not load save file!
 *
 */
/* ----------------------------------------------------------------------------
 * Autosave Settings
 * ----------------------------------------------------------------------------
 */
/*~struct~Autosave:
 *
 * @param General
 *
 * @param AutosaveType:str
 * @text Autosave Type
 * @parent General
 * @type select
 * @option Autosave File: Dedicated file for autosaves.
 * @value file0
 * @option Current File: Overwrites the current save file.
 * @value current
 * @option Autosave File + Current File: Both of the above.
 * @value both
 * @desc Select autosave type.
 * Requires Database => System 1 => [x] Enable Autosave
 * @default file0
 *
 * @param Requests
 *
 * @param RequestsRequireSaveEnable:eval
 * @text Requires Save Enable?
 * @parent Requests
 * @type boolean
 * @on Requires Save Enable
 * @off Doesn't Require
 * @desc Autosave requests require Saving to be enabled?
 * @default true
 *
 * @param AfterBattle:eval
 * @text Request after Battle?
 * @parent Requests
 * @type boolean
 * @on Autosave
 * @off Don't
 * @desc Requests an autosave after battle?
 * @default true
 *
 * @param AfterTransfer:eval
 * @text Request on Transfer?
 * @parent Requests
 * @type boolean
 * @on Autosave
 * @off Don't
 * @desc Requests an autosave after a map transfer?
 * @default true
 *
 * @param AfterMenuCall:eval
 * @text Request on Menu Open?
 * @parent Requests
 * @type boolean
 * @on Autosave
 * @off Don't
 * @desc Requests an autosave after opening the main menu?
 * @default true
 *
 * @param AfterExitMenu:eval
 * @text Request on Menu Exit?
 * @parent Requests
 * @type boolean
 * @on Autosave
 * @off Don't
 * @desc Requests an autosave after exiting the main menu?
 * @default true
 *
 * @param JavaScript
 *
 * @param OnAutosaveSuccessJS:func
 * @text JS: On Success
 * @parent JavaScript
 * @type note
 * @desc Code to perform when an autosave is successful.
 * @default "// Declare Constants\nconst scene = this;\n\n// Actions\n"
 *
 * @param OnAutosaveFailureJS:func
 * @text JS: On Failure
 * @parent JavaScript
 * @type note
 * @desc Code to perform when an autosave has failed.
 * @default "// Declare Constants\nconst scene = this;\n\n// Actions\n"
 *
 */
/* ----------------------------------------------------------------------------
 * Autosave Confirm Window Settings
 * ----------------------------------------------------------------------------
 */
/*~struct~AutosaveConfirm:
 *
 * @param General
 *
 * @param Enable:eval
 * @text Enable Window?
 * @parent General
 * @type boolean
 * @on Enable
 * @off Don't
 * @desc Enable the Autoave Confirmation Window?
 * @default true
 *
 * @param Duration:num
 * @text Pop Up Duration
 * @parent General
 * @type number
 * @min 1
 * @desc How long should the window be open for before closing?
 * Insert the time in milliseconds.
 * @default 1000
 *
 * @param ScreenPosition:str
 * @text Screen Position
 * @parent General
 * @type select
 * @option Lower Left
 * @value lower left
 * @option Lower Center
 * @value lower center
 * @option Lower Right
 * @value lower right
 * @option Middle Left
 * @value middle left
 * @option Middle Center
 * @value middle center
 * @option Middle Right
 * @value middle right
 * @option Upper Left
 * @value upper left
 * @option Upper Center
 * @value upper center
 * @option Upper Right
 * @value upper right
 * @desc Where does this window appear on the screen?
 * @default lower right
 *
 * @param Vocabulary
 *
 * @param VocabAutosaveSuccess:str
 * @text Pop Up: Save Success
 * @parent Vocabulary
 * @desc Text used for an "Autosave Success" message popup.
 * Text codes are allowed.
 * @default \I[193]Autosaved!
 *
 * @param VocabAutosaveFailure:str
 * @text Pop Up: Save Failure
 * @parent Vocabulary
 * @desc Text used for an "Autosave Failure" message popup.
 * Text codes are allowed.
 * @default \I[194]Autosave failed!
 *
 */
/* ----------------------------------------------------------------------------
 * Autosave Options Settings
 * ----------------------------------------------------------------------------
 */
/*~struct~AutosaveOption:
 *
 * @param AddOption:eval
 * @text Add Option?
 * @type boolean
 * @on Add
 * @off Don't Add
 * @desc Add the 'Autosave' option to the Options menu?
 * @default true
 *
 * @param AdjustRect:eval
 * @text Adjust Window Height
 * @type boolean
 * @on Adjust
 * @off Don't
 * @desc Automatically adjust the options window height?
 * @default true
 *
 * @param Name:str
 * @text Option Name
 * @desc Command name of the option.
 * @default Autosave
 *
 * @param Default:eval
 * @text Default Value
 * @type boolean
 * @on Enable
 * @off Disable
 * @desc Determine the default value of this option.
 * @default true
 *
 */
/* ----------------------------------------------------------------------------
 * Save Menu Style Settings
 * ----------------------------------------------------------------------------
 */
/*~struct~SaveMenu:
 *
 * @param General
 *
 * @param LatestText:str
 * @text Latest Text
 * @parent General
 * @desc Text used to depict latest save file.
 * @default NEW!
 *
 * @param LatestColor:str
 * @text Latest Color
 * @parent General
 * @desc Use #rrggbb for custom colors or regular numbers
 * for text colors from the Window Skin.
 * @default #f49ac1
 *
 * @param SpriteWidth:num
 * @text Sprite Width
 * @parent General
 * @type number
 * @desc Pixel width of map sprites when drawn in the Save Menu.
 * @default 48
 *
 * @param SvBattlerWidth:num
 * @text SV Battler Width
 * @parent General
 * @type number
 * @desc Pixel width of sv battlers when drawn in the Save Menu.
 * @default 64
 *
 * @param MakeSavefileInfoJS:func
 * @text JS: Save Display Info
 * @parent General
 * @type note
 * @desc Code that, upon saving, determines which info is quickly stored for displaying.
 * @default "// Declare Constants\nconst info = arguments[0];\n\n// Store Displayed Save Data\ninfo.gold = $gameParty.gold();\ninfo.svbattlers = $gameParty.svbattlersForSaveFile();\ninfo.description = $gameSystem.getSaveDescription() || '';\ninfo.picture = $gameSystem.getSavePicture() || '';\n\n// Return Save Info\nreturn info;"
 *
 * @param List
 * @text List Style
 *
 * @param ListRows:num
 * @text Rows
 * @parent List
 * @type number
 * @min 1
 * @desc Number of rows for this style.
 * @default 4
 *
 * @param ListCols:num
 * @text Columns
 * @parent List
 * @type number
 * @min 1
 * @desc Number of column for this style.
 * @default 1
 *
 * @param ListContentsJS:func
 * @text JS: Draw Contents
 * @parent List
 * @type note
 * @desc Code on how to draw the contents for this style.
 * @default "// Declare Variables\nconst info = arguments[0];\nconst rect = arguments[1];\nconst lineHeight = this.lineHeight();\nconst padding = this.itemPadding();\nconst c1 = ColorManager.dimColor1();\nconst c2 = ColorManager.dimColor2();\n\n// Draw Actors\nconst minimumScale = true;\nthis.drawCenteredPicture(info.picture, rect.x, rect.y, rect.width, rect.height, minimumScale);\nlet ch = rect.height;\nif (this.actorStyle() === 'sprite') {\n    ch -= lineHeight - 8;\n} else if (this.actorStyle() === 'svbattler') {\n    ch -= lineHeight - 12;\n}\nthis.drawActors(info, rect.x + padding, rect.y, rect.width - padding * 2, ch);\n\n// Draw Gradients\nthis.contents.gradientFillRect(rect.x, rect.y, rect.width, lineHeight, c2, c1, true);\nif (info.gold || info.description) {\n    const gy = rect.y + rect.height - lineHeight;\n    this.contents.gradientFillRect(rect.x, gy, rect.width, lineHeight, c1, c2, true);\n}\n\n// Draw Data\nthis.contents.fontSize = 18;\ny = rect.y;\nthis.drawPlaytime(info, rect.x + padding, y, rect.width - padding * 2, 'right');\nthis.drawTimestamp(info, rect.x + padding, y, rect.width - padding * 2, 'center');\ny = rect.y + rect.height - lineHeight;\nif (info.gold) {\n    this.drawCurrency(info, rect.x + padding, y, rect.width - padding * 2);\n}\n\n// Draw Description\ny = rect.y + rect.height - lineHeight;\nthis.drawDescription(info, rect.x + padding, y, rect.width - padding * 2, 'left');"
 *
 * @param ListFileDataJS:func
 * @text JS: Draw File Data
 * @parent List
 * @type note
 * @desc Code on how to draw the file data for this style.
 * @default "// Declare Constants\nconst savefileId = arguments[0];\nconst rect = arguments[1];\nconst lineHeight = this.lineHeight();\nconst padding = this.itemPadding();\nconst y2 = rect.y + ((rect.height - lineHeight) / 2);\n\n// Draw File Data\nthis.drawTitle(savefileId, rect.x + padding, rect.y);\nthis.drawLatestMarker(savefileId, rect.x + padding, y2);"
 *
 * @param Vertical
 * @text Vertical Style
 *
 * @param VertRows:num
 * @text Rows
 * @parent Vertical
 * @type number
 * @min 1
 * @desc Number of rows for this style.
 * @default 1
 *
 * @param VertCols:num
 * @text Columns
 * @parent Vertical
 * @type number
 * @min 1
 * @desc Number of column for this style.
 * @default 3
 *
 * @param VertContentsJS:func
 * @text JS: Draw Contents
 * @parent Vertical
 * @type note
 * @desc Code on how to draw the contents for this style.
 * @default "// Declare Variables\nconst info = arguments[0];\nconst rect = arguments[1];\nconst lineHeight = this.lineHeight();\nconst padding = this.itemPadding();\nconst c1 = ColorManager.dimColor1();\nconst c2 = ColorManager.dimColor2();\n\n// Draw Actors\nconst minimumScale = true;\nthis.drawCenteredPicture(info.picture, rect.x, rect.y, rect.width, rect.height, minimumScale);\nconst ch = this.actorStyle() === 'face' ? ImageManager.faceHeight : ImageManager.saveMenuSvBattlerWidth;\nconst cy = rect.y + ((rect.height - ch) / 2);\nthis.drawActors(info, rect.x + padding, cy, rect.width - padding * 2, ch);\n\n// Draw Gradients\nthis.contents.gradientFillRect(rect.x, rect.y, rect.width, lineHeight, c2, c1, true);\nconst gy = rect.y + rect.height - lineHeight * 2;\nthis.contents.gradientFillRect(rect.x, gy, rect.width, lineHeight * 2, c1, c2, true);\n\n// Draw Description\ny = rect.y + lineHeight * 2;\nthis.setWordWrap(true);\nthis.drawDescription(info, rect.x + padding, y, rect.width - padding * 2, 'left');\nthis.resetWordWrap(false);\n\n// Draw Data\nthis.contents.fontSize = 18;\ny = rect.y + rect.height - lineHeight;\nthis.drawTimestamp(info, rect.x + padding, y, rect.width - padding * 2, 'center');\ny -= lineHeight;\nthis.drawPlaytime(info, rect.x + padding, y, rect.width - padding * 2, 'center');\nif (info.gold) {\n    y -= lineHeight;\n    this.drawCurrency(info, rect.x + padding, y, rect.width - padding * 2);\n}"
 *
 * @param VertFileDataJS:func
 * @text JS: Draw File Data
 * @parent Vertical
 * @type note
 * @desc Code on how to draw the file data for this style.
 * @default "// Declare Constants\nconst savefileId = arguments[0];\nconst rect = arguments[1];\nconst lineHeight = this.lineHeight();\nconst padding = this.itemPadding();\n\n// Draw File Data\nthis.drawTitle(savefileId, rect.x + padding, rect.y);\nconst x2 = rect.x + rect.width - padding - this.textWidth(TextManager.latestSave);\nthis.drawLatestMarker(savefileId, x2, rect.y);"
 *
 * @param Box
 * @text Box Style
 *
 * @param BoxRows:num
 * @text Rows
 * @parent Box
 * @type number
 * @min 1
 * @desc Number of rows for this style.
 * @default 2
 *
 * @param BoxCols:num
 * @text Columns
 * @parent Box
 * @type number
 * @min 1
 * @desc Number of column for this style.
 * @default 3
 *
 * @param BoxContentsJS:func
 * @text JS: Draw Contents
 * @parent Box
 * @type note
 * @desc Code on how to draw the contents for this style.
 * @default "// Declare Variables\nconst info = arguments[0];\nconst rect = arguments[1];\nconst lineHeight = this.lineHeight();\nconst padding = this.itemPadding();\nconst c1 = ColorManager.dimColor1();\nconst c2 = ColorManager.dimColor2();\n\n// Draw Actors\nconst minimumScale = false;\nthis.drawCenteredPicture(info.picture, rect.x, rect.y, rect.width, rect.height, minimumScale);\nconst rh = rect.height - lineHeight * 3;\nconst ch = ImageManager.faceHeight;\nconst cy = rect.y + ((rh - ch) / 2) + lineHeight;\nthis.drawActors(info, rect.x + 1, cy, rect.width - 2, ch);\n\n// Draw Gradients\nthis.contents.gradientFillRect(rect.x, rect.y, rect.width, lineHeight, c2, c1, true);\nconst gy = rect.y + rect.height - lineHeight * 2;\nthis.contents.gradientFillRect(rect.x, gy, rect.width, lineHeight * 2, c1, c2, true);\n\n// Draw Data\nthis.contents.fontSize = 18;\ny = rect.y + lineHeight;\nthis.contents.gradientFillRect(rect.x, y, rect.width, lineHeight, c2, c1, false);\nthis.drawTimestamp(info, rect.x + padding, y, rect.width - padding * 2, 'right');\ny += lineHeight;\nconst hw = rect.width / 2;\nthis.contents.gradientFillRect(rect.x + hw, y, hw, lineHeight, c2, c1, false);\nthis.drawPlaytime(info, rect.x + padding, y, rect.width - padding * 2, 'right');\nif (info.gold) {\n    // Ignore drawing gold in this style\n    // y = rect.y + rect.height - lineHeight * 3;\n    // this.drawCurrency(info, rect.x + padding, y, rect.width - padding * 2);\n}\n\n// Draw Description\ny = rect.y + rect.height - lineHeight * 2;\nthis.setWordWrap(true);\nthis.drawDescription(info, rect.x + padding, y, rect.width - padding * 2, 'left');\nthis.resetWordWrap(false);"
 *
 * @param BoxFileDataJS:func
 * @text JS: Draw File Data
 * @parent Box
 * @type note
 * @desc Code on how to draw the file data for this style.
 * @default "// Declare Constants\nconst savefileId = arguments[0];\nconst rect = arguments[1];\nconst lineHeight = this.lineHeight();\nconst padding = this.itemPadding();\n\n// Draw File Data\nthis.drawTitle(savefileId, rect.x + padding, rect.y);\nconst x2 = rect.x + rect.width - padding - this.textWidth(TextManager.latestSave);\nthis.drawLatestMarker(savefileId, x2, rect.y);"
 *
 * @param Large
 * @text Large Style
 *
 * @param LargeRows:num
 * @text Rows
 * @parent Large
 * @type number
 * @min 1
 * @desc Number of rows for this style.
 * @default 1
 *
 * @param LargeCols:num
 * @text Columns
 * @parent Large
 * @type number
 * @min 1
 * @desc Number of column for this style.
 * @default 1
 *
 * @param LargeContentsJS:func
 * @text JS: Draw Contents
 * @parent Large
 * @type note
 * @desc Code on how to draw the contents for this style.
 * @default "// Declare Variables\nconst info = arguments[0];\nconst rect = arguments[1];\nconst lineHeight = this.lineHeight();\nconst padding = this.itemPadding();\nconst c1 = ColorManager.dimColor1();\nconst c2 = ColorManager.dimColor2();\n\n// Draw Actors\nconst minimumScale = false;\nthis.drawCenteredPicture(info.picture, rect.x, rect.y, rect.width, rect.height, minimumScale);\nconst ch = this.actorStyle() === 'face' ? ImageManager.faceHeight : ImageManager.saveMenuSvBattlerWidth;\nconst cy = rect.y + ((rect.height - ch) / 2);\nthis.drawActors(info, rect.x + padding, cy, rect.width - padding * 2, ch);\n\n// Draw Gradients\nthis.contents.gradientFillRect(rect.x, rect.y, rect.width, lineHeight, c2, c1, true);\nconst gy = rect.y + rect.height - lineHeight;\nthis.contents.gradientFillRect(rect.x, gy, rect.width, lineHeight, c1, c2, true);\n\n// Draw Description\ny = rect.y + lineHeight * 1.5;\nthis.setWordWrap(true);\nthis.drawDescription(info, rect.x + padding * 4, y, rect.width - padding * 8, 'left');\nthis.resetWordWrap(false);\n\n// Draw Data\nthis.contents.fontSize = 18;\nthis.drawTimestamp(info, rect.x + padding, rect.y, rect.width - padding * 2, 'center');\ny = rect.y + rect.height - lineHeight;\nthis.drawPlaytime(info, rect.x + padding, y, rect.width - padding * 2, 'center');\nif (info.gold) {\n    this.drawCurrency(info, rect.x + padding, y, rect.width - padding * 2);\n}"
 *
 * @param LargeFileDataJS:func
 * @text JS: Draw File Data
 * @parent Large
 * @type note
 * @desc Code on how to draw the file data for this style.
 * @default "// Declare Constants\nconst savefileId = arguments[0];\nconst rect = arguments[1];\nconst lineHeight = this.lineHeight();\nconst padding = this.itemPadding();\n\n// Draw File Data\nthis.drawTitle(savefileId, rect.x + padding, rect.y);\nconst x2 = rect.x + rect.width - padding - this.textWidth(TextManager.latestSave);\nthis.drawLatestMarker(savefileId, x2, rect.y);"
 *
 */
//=============================================================================

const _0xba320c=_0x22dc;(function(_0x26c159,_0x28dde8){const _0x1b2185=_0x22dc,_0x38499d=_0x26c159();while(!![]){try{const _0x282272=-parseInt(_0x1b2185(0x20a))/0x1+-parseInt(_0x1b2185(0x1cd))/0x2+parseInt(_0x1b2185(0x27c))/0x3*(-parseInt(_0x1b2185(0x2e9))/0x4)+-parseInt(_0x1b2185(0x278))/0x5+parseInt(_0x1b2185(0x2fa))/0x6*(-parseInt(_0x1b2185(0x1ae))/0x7)+parseInt(_0x1b2185(0x186))/0x8+-parseInt(_0x1b2185(0x2c6))/0x9*(-parseInt(_0x1b2185(0x1d4))/0xa);if(_0x282272===_0x28dde8)break;else _0x38499d['push'](_0x38499d['shift']());}catch(_0x2012cd){_0x38499d['push'](_0x38499d['shift']());}}}(_0x60f0,0x83204));var label=_0xba320c(0x209),tier=tier||0x0,dependencies=[],pluginData=$plugins[_0xba320c(0x2cb)](function(_0x1eec3e){const _0x227435=_0xba320c;return _0x1eec3e[_0x227435(0x1c1)]&&_0x1eec3e['description']['includes']('['+label+']');})[0x0];VisuMZ[label][_0xba320c(0x24b)]=VisuMZ[label]['Settings']||{},VisuMZ['ConvertParams']=function(_0x492dea,_0x740f52){const _0x16a8a6=_0xba320c;for(const _0x4572e0 in _0x740f52){if(_0x4572e0[_0x16a8a6(0x27b)](/(.*):(.*)/i)){const _0x320ad8=String(RegExp['$1']),_0x17a7c4=String(RegExp['$2'])[_0x16a8a6(0x18c)]()[_0x16a8a6(0x1ad)]();let _0x1b52f8,_0x3fc908,_0x30b500;switch(_0x17a7c4){case _0x16a8a6(0x1a1):_0x1b52f8=_0x740f52[_0x4572e0]!==''?Number(_0x740f52[_0x4572e0]):0x0;break;case _0x16a8a6(0x250):_0x3fc908=_0x740f52[_0x4572e0]!==''?JSON[_0x16a8a6(0x2f5)](_0x740f52[_0x4572e0]):[],_0x1b52f8=_0x3fc908['map'](_0x21ea27=>Number(_0x21ea27));break;case'EVAL':_0x1b52f8=_0x740f52[_0x4572e0]!==''?eval(_0x740f52[_0x4572e0]):null;break;case _0x16a8a6(0x2dd):_0x3fc908=_0x740f52[_0x4572e0]!==''?JSON['parse'](_0x740f52[_0x4572e0]):[],_0x1b52f8=_0x3fc908[_0x16a8a6(0x2fe)](_0xed441c=>eval(_0xed441c));break;case _0x16a8a6(0x190):_0x1b52f8=_0x740f52[_0x4572e0]!==''?JSON[_0x16a8a6(0x2f5)](_0x740f52[_0x4572e0]):'';break;case _0x16a8a6(0x1fc):_0x3fc908=_0x740f52[_0x4572e0]!==''?JSON['parse'](_0x740f52[_0x4572e0]):[],_0x1b52f8=_0x3fc908[_0x16a8a6(0x2fe)](_0x50ff2d=>JSON[_0x16a8a6(0x2f5)](_0x50ff2d));break;case'FUNC':_0x1b52f8=_0x740f52[_0x4572e0]!==''?new Function(JSON['parse'](_0x740f52[_0x4572e0])):new Function(_0x16a8a6(0x304));break;case'ARRAYFUNC':_0x3fc908=_0x740f52[_0x4572e0]!==''?JSON[_0x16a8a6(0x2f5)](_0x740f52[_0x4572e0]):[],_0x1b52f8=_0x3fc908[_0x16a8a6(0x2fe)](_0x3fc0bd=>new Function(JSON[_0x16a8a6(0x2f5)](_0x3fc0bd)));break;case'STR':_0x1b52f8=_0x740f52[_0x4572e0]!==''?String(_0x740f52[_0x4572e0]):'';break;case _0x16a8a6(0x2b0):_0x3fc908=_0x740f52[_0x4572e0]!==''?JSON['parse'](_0x740f52[_0x4572e0]):[],_0x1b52f8=_0x3fc908['map'](_0x3a32fe=>String(_0x3a32fe));break;case'STRUCT':_0x30b500=_0x740f52[_0x4572e0]!==''?JSON['parse'](_0x740f52[_0x4572e0]):{},_0x492dea[_0x320ad8]={},VisuMZ['ConvertParams'](_0x492dea[_0x320ad8],_0x30b500);continue;case _0x16a8a6(0x249):_0x3fc908=_0x740f52[_0x4572e0]!==''?JSON[_0x16a8a6(0x2f5)](_0x740f52[_0x4572e0]):[],_0x1b52f8=_0x3fc908[_0x16a8a6(0x2fe)](_0x1fb246=>VisuMZ['ConvertParams']({},JSON['parse'](_0x1fb246)));break;default:continue;}_0x492dea[_0x320ad8]=_0x1b52f8;}}return _0x492dea;},(_0x5b479c=>{const _0x5d02d5=_0xba320c,_0x3592be=_0x5b479c['name'];for(const _0x43ed74 of dependencies){if(!Imported[_0x43ed74]){alert(_0x5d02d5(0x287)[_0x5d02d5(0x281)](_0x3592be,_0x43ed74)),SceneManager[_0x5d02d5(0x1bf)]();break;}}const _0x599595=_0x5b479c[_0x5d02d5(0x2ab)];if(_0x599595[_0x5d02d5(0x27b)](/\[Version[ ](.*?)\]/i)){const _0x414030=Number(RegExp['$1']);_0x414030!==VisuMZ[label][_0x5d02d5(0x294)]&&(alert(_0x5d02d5(0x192)[_0x5d02d5(0x281)](_0x3592be,_0x414030)),SceneManager[_0x5d02d5(0x1bf)]());}if(_0x599595['match'](/\[Tier[ ](\d+)\]/i)){const _0x2a024d=Number(RegExp['$1']);_0x2a024d<tier?(alert(_0x5d02d5(0x235)[_0x5d02d5(0x281)](_0x3592be,_0x2a024d,tier)),SceneManager[_0x5d02d5(0x1bf)]()):tier=Math[_0x5d02d5(0x299)](_0x2a024d,tier);}VisuMZ[_0x5d02d5(0x288)](VisuMZ[label][_0x5d02d5(0x24b)],_0x5b479c['parameters']);})(pluginData),PluginManager[_0xba320c(0x2cd)](pluginData['name'],_0xba320c(0x25f),_0x286a65=>{const _0x22c4fc=_0xba320c;if(!DataManager[_0x22c4fc(0x2fc)]())return;VisuMZ['ConvertParams'](_0x286a65,_0x286a65);if($gameSystem)$gameSystem['enableAutosave'](_0x286a65[_0x22c4fc(0x241)]);}),PluginManager[_0xba320c(0x2cd)](pluginData[_0xba320c(0x2f9)],_0xba320c(0x201),_0x4f07ec=>{const _0x178ce1=_0xba320c;if(!DataManager[_0x178ce1(0x2fc)]()||$gameParty['inBattle']())return;SceneManager[_0x178ce1(0x257)][_0x178ce1(0x24f)]();}),PluginManager[_0xba320c(0x2cd)](pluginData[_0xba320c(0x2f9)],_0xba320c(0x229),_0x52bd1d=>{const _0x15ee66=_0xba320c;if(!DataManager['isAutosaveCompatible']()||$gameParty[_0x15ee66(0x196)]())return;SceneManager['_scene'][_0x15ee66(0x1e8)]();}),PluginManager[_0xba320c(0x2cd)](pluginData[_0xba320c(0x2f9)],_0xba320c(0x226),_0x34311a=>{const _0x118f18=_0xba320c;if(!DataManager[_0x118f18(0x2fc)]()||$gameParty[_0x118f18(0x196)]())return;SceneManager[_0x118f18(0x257)]['forceAutosave']();}),PluginManager[_0xba320c(0x2cd)](pluginData[_0xba320c(0x2f9)],_0xba320c(0x263),_0x47c5b5=>{const _0x30c342=_0xba320c;SceneManager[_0x30c342(0x257)][_0x30c342(0x2b9)]();}),PluginManager[_0xba320c(0x2cd)](pluginData[_0xba320c(0x2f9)],_0xba320c(0x2e0),_0x643258=>{const _0x504a90=_0xba320c;VisuMZ['ConvertParams'](_0x643258,_0x643258);if($gameSystem)$gameSystem[_0x504a90(0x29d)](_0x643258[_0x504a90(0x1d3)]);}),PluginManager[_0xba320c(0x2cd)](pluginData[_0xba320c(0x2f9)],_0xba320c(0x1a2),_0x26b62d=>{const _0x422bd3=_0xba320c;VisuMZ['ConvertParams'](_0x26b62d,_0x26b62d);if($gameSystem)$gameSystem[_0x422bd3(0x22c)](_0x26b62d[_0x422bd3(0x29f)]);}),VisuMZ[_0xba320c(0x209)][_0xba320c(0x2e4)]=Scene_Boot[_0xba320c(0x1e4)][_0xba320c(0x1ea)],Scene_Boot['prototype']['onDatabaseLoaded']=function(){const _0x1fc5e7=_0xba320c;VisuMZ['SaveCore'][_0x1fc5e7(0x2e4)]['call'](this),this[_0x1fc5e7(0x2d5)](),this[_0x1fc5e7(0x18b)]();},Scene_Boot[_0xba320c(0x1e4)][_0xba320c(0x2d5)]=function(){const _0x24f96b=_0xba320c;StorageManager[_0x24f96b(0x2eb)]()===_0x24f96b(0x2bd)&&($dataSystem[_0x24f96b(0x29e)]=!![]);},VisuMZ[_0xba320c(0x1aa)]=[],VisuMZ[_0xba320c(0x220)]=[],Scene_Boot[_0xba320c(0x1e4)]['process_VisuMZ_SaveCore_Switches_Variables']=function(){const _0x5b2772=_0xba320c;for(let _0x5720c6=0x1;_0x5720c6<$dataSystem['switches'][_0x5b2772(0x1cc)];_0x5720c6++){if($dataSystem[_0x5b2772(0x1ca)][_0x5720c6][_0x5b2772(0x27b)](/<GLOBAL>/i))VisuMZ[_0x5b2772(0x1aa)][_0x5b2772(0x1e9)](_0x5720c6);}for(let _0x5d67df=0x1;_0x5d67df<$dataSystem[_0x5b2772(0x2b1)][_0x5b2772(0x1cc)];_0x5d67df++){if($dataSystem[_0x5b2772(0x2b1)][_0x5d67df]['match'](/<GLOBAL>/i))VisuMZ[_0x5b2772(0x220)][_0x5b2772(0x1e9)](_0x5d67df);}},VisuMZ[_0xba320c(0x209)][_0xba320c(0x210)]=DataManager[_0xba320c(0x2be)],DataManager['createGameObjects']=function(){const _0x2bc70d=_0xba320c;VisuMZ[_0x2bc70d(0x209)][_0x2bc70d(0x210)][_0x2bc70d(0x17c)](this),Scene_File[_0x2bc70d(0x19e)]=$gameParty[_0x2bc70d(0x227)]();},DataManager['isAutosaveCompatible']=function(){const _0x82db84=_0xba320c;return!DataManager[_0x82db84(0x2a6)]()&&!DataManager[_0x82db84(0x2f2)]()&&$dataSystem['optAutosave'];},DataManager['maxSavefiles']=function(){const _0x1b127a=_0xba320c;if(StorageManager['saveStyle']()===_0x1b127a(0x2bd))return 0x1;let _0x2faa18=VisuMZ['SaveCore'][_0x1b127a(0x24b)]['Save'][_0x1b127a(0x2a9)]?0x0:0x1;return VisuMZ['SaveCore']['Settings'][_0x1b127a(0x21c)][_0x1b127a(0x2ad)]+_0x2faa18;},DataManager[_0xba320c(0x19a)]=function(_0x28880b){const _0x535f4a=_0xba320c,_0x3a57b0=VisuMZ[_0x535f4a(0x209)][_0x535f4a(0x24b)]['Save'][_0x535f4a(0x223)];return _0x3a57b0[_0x535f4a(0x281)](_0x28880b);},VisuMZ['SaveCore'][_0xba320c(0x2f7)]=DataManager['makeSavefileInfo'],DataManager[_0xba320c(0x2ae)]=function(){const _0x66741e=_0xba320c,_0x209c31=VisuMZ[_0x66741e(0x209)][_0x66741e(0x2f7)][_0x66741e(0x17c)](this);return VisuMZ[_0x66741e(0x209)][_0x66741e(0x24b)][_0x66741e(0x1cf)][_0x66741e(0x195)][_0x66741e(0x17c)](this,_0x209c31);},VisuMZ['SaveCore'][_0xba320c(0x282)]=DataManager[_0xba320c(0x2ef)],DataManager[_0xba320c(0x2ef)]=function(){const _0x1bfb05=_0xba320c;VisuMZ[_0x1bfb05(0x209)][_0x1bfb05(0x282)]['call'](this),this['loadPartyImagesForSavefile']();},DataManager['loadPartyImagesForSavefile']=function(){const _0x4f6533=_0xba320c;for(const _0x3e1673 of $gameParty[_0x4f6533(0x222)]()){_0x3e1673[_0x4f6533(0x1c9)]()&&ImageManager[_0x4f6533(0x1cb)](_0x3e1673['faceName']()),_0x3e1673[_0x4f6533(0x271)]()&&ImageManager[_0x4f6533(0x1e6)](_0x3e1673[_0x4f6533(0x271)]()),_0x3e1673[_0x4f6533(0x19c)]()&&ImageManager[_0x4f6533(0x1d6)](_0x3e1673['battlerName']());}},ConfigManager[_0xba320c(0x2e6)]=VisuMZ[_0xba320c(0x209)]['Settings'][_0xba320c(0x225)][_0xba320c(0x2cc)],ConfigManager[_0xba320c(0x29a)]=[],ConfigManager['globalVariables']=[],VisuMZ[_0xba320c(0x209)][_0xba320c(0x247)]=ConfigManager['makeData'],ConfigManager[_0xba320c(0x19f)]=function(){const _0x22de84=_0xba320c,_0x51696e=VisuMZ[_0x22de84(0x209)][_0x22de84(0x247)][_0x22de84(0x17c)](this);return _0x51696e[_0x22de84(0x2e6)]=this['autosave']||VisuMZ[_0x22de84(0x209)][_0x22de84(0x24b)][_0x22de84(0x225)][_0x22de84(0x2cc)],_0x51696e[_0x22de84(0x29a)]=this[_0x22de84(0x29a)]||[],_0x51696e['globalVariables']=this[_0x22de84(0x232)]||[],_0x51696e;},VisuMZ[_0xba320c(0x209)][_0xba320c(0x295)]=ConfigManager[_0xba320c(0x2d4)],ConfigManager[_0xba320c(0x2d4)]=function(_0x22728c){const _0x2da001=_0xba320c;VisuMZ['SaveCore']['ConfigManager_applyData']['call'](this,_0x22728c),this[_0x2da001(0x2e6)]=_0x22728c[_0x2da001(0x2e6)]!==undefined?_0x22728c[_0x2da001(0x2e6)]:VisuMZ[_0x2da001(0x209)][_0x2da001(0x24b)][_0x2da001(0x225)]['Default'],this[_0x2da001(0x29a)]=_0x22728c[_0x2da001(0x29a)]||[],this[_0x2da001(0x232)]=_0x22728c['globalVariables']||[];},StorageManager[_0xba320c(0x23e)]=function(){const _0x5c6fea=_0xba320c;return Utils[_0x5c6fea(0x198)]()?VisuMZ[_0x5c6fea(0x209)][_0x5c6fea(0x24b)][_0x5c6fea(0x21c)][_0x5c6fea(0x1ee)]:![];},StorageManager[_0xba320c(0x2d8)]=function(_0x51efed){const _0x3d0d21=_0xba320c,_0x54ae0d=this[_0x3d0d21(0x27e)](),_0x21e15c=VisuMZ[_0x3d0d21(0x209)][_0x3d0d21(0x24b)][_0x3d0d21(0x21c)][_0x3d0d21(0x1c7)];return _0x54ae0d+_0x21e15c[_0x3d0d21(0x281)](_0x51efed);},StorageManager[_0xba320c(0x2ac)]=function(_0x468d79){const _0x212efd=_0xba320c,_0x5ef9ba=$dataSystem[_0x212efd(0x272)][_0x212efd(0x26f)],_0x5976e6=VisuMZ[_0x212efd(0x209)]['Settings'][_0x212efd(0x21c)][_0x212efd(0x237)];return _0x5976e6['format'](_0x5ef9ba,_0x468d79);},StorageManager[_0xba320c(0x1eb)]=function(){const _0x7c991b=_0xba320c;return VisuMZ[_0x7c991b(0x209)][_0x7c991b(0x24b)]['Save'][_0x7c991b(0x172)];},StorageManager[_0xba320c(0x2eb)]=function(){const _0x4edf6b=_0xba320c;return VisuMZ[_0x4edf6b(0x209)][_0x4edf6b(0x24b)][_0x4edf6b(0x21c)]['SaveStyle'];},StorageManager[_0xba320c(0x22f)]=function(){const _0x17ea2b=_0xba320c;return this[_0x17ea2b(0x2eb)]()===_0x17ea2b(0x2bd)?_0x17ea2b(0x213):VisuMZ[_0x17ea2b(0x209)][_0x17ea2b(0x24b)]['Autosave'][_0x17ea2b(0x1ba)];},TextManager[_0xba320c(0x203)]=VisuMZ[_0xba320c(0x209)][_0xba320c(0x24b)][_0xba320c(0x21c)][_0xba320c(0x1ce)],TextManager[_0xba320c(0x1d9)]=VisuMZ[_0xba320c(0x209)][_0xba320c(0x24b)][_0xba320c(0x1fe)][_0xba320c(0x302)],TextManager[_0xba320c(0x246)]=VisuMZ[_0xba320c(0x209)][_0xba320c(0x24b)][_0xba320c(0x1fe)][_0xba320c(0x1e2)],TextManager[_0xba320c(0x2b7)]=VisuMZ['SaveCore']['Settings']['SaveConfirm']['VocabLoadFailure'],TextManager[_0xba320c(0x197)]=VisuMZ[_0xba320c(0x209)][_0xba320c(0x24b)][_0xba320c(0x225)]['Name'],TextManager[_0xba320c(0x22d)]=VisuMZ[_0xba320c(0x209)]['Settings']['AutosaveConfirm'][_0xba320c(0x177)],TextManager[_0xba320c(0x188)]=VisuMZ[_0xba320c(0x209)]['Settings']['AutosaveConfirm'][_0xba320c(0x2de)],TextManager[_0xba320c(0x2dc)]=VisuMZ[_0xba320c(0x209)][_0xba320c(0x24b)]['SaveMenu']['LatestText'],ColorManager['latestSavefile']=function(){const _0x2419d4=_0xba320c,_0x462c7f=_0x2419d4(0x1ac);this[_0x2419d4(0x2c2)]=this[_0x2419d4(0x2c2)]||{};if(this[_0x2419d4(0x2c2)][_0x462c7f])return this[_0x2419d4(0x2c2)][_0x462c7f];const _0x1338e9=VisuMZ[_0x2419d4(0x209)][_0x2419d4(0x24b)][_0x2419d4(0x1cf)][_0x2419d4(0x291)];return this[_0x2419d4(0x1d0)](_0x462c7f,_0x1338e9);},ColorManager['getColorDataFromPluginParameters']=function(_0x1b91ce,_0x350e18){const _0x71df5a=_0xba320c;return _0x350e18=String(_0x350e18),this[_0x71df5a(0x2c2)]=this[_0x71df5a(0x2c2)]||{},_0x350e18['match'](/#(.*)/i)?this[_0x71df5a(0x2c2)][_0x1b91ce]=_0x71df5a(0x20f)[_0x71df5a(0x281)](String(RegExp['$1'])):this[_0x71df5a(0x2c2)][_0x1b91ce]=this[_0x71df5a(0x214)](Number(_0x350e18)),this['_colorCache'][_0x1b91ce];},VisuMZ[_0xba320c(0x209)]['Game_System_initialize']=Game_System[_0xba320c(0x1e4)]['initialize'],Game_System[_0xba320c(0x1e4)][_0xba320c(0x23a)]=function(){const _0x1f2275=_0xba320c;VisuMZ[_0x1f2275(0x209)][_0x1f2275(0x1af)][_0x1f2275(0x17c)](this),this[_0x1f2275(0x24d)]();},Game_System[_0xba320c(0x1e4)][_0xba320c(0x24d)]=function(){const _0x16d112=_0xba320c;this[_0x16d112(0x24c)]={'autosaveEnabled':!![],'saveDescription':'','savePicture':''};},Game_System[_0xba320c(0x1e4)][_0xba320c(0x28f)]=function(){const _0x5a6876=_0xba320c;if(!$dataSystem[_0x5a6876(0x29e)])return![];if(this[_0x5a6876(0x24c)]===undefined)this['initSaveCore']();if(this['_SaveCoreSettings'][_0x5a6876(0x22b)]===undefined)this[_0x5a6876(0x24d)]();return this[_0x5a6876(0x24c)][_0x5a6876(0x22b)];},Game_System[_0xba320c(0x1e4)]['enableAutosave']=function(_0x53077b){const _0xc7a655=_0xba320c;if(!$dataSystem[_0xc7a655(0x29e)])return;if(this['_SaveCoreSettings']===undefined)this[_0xc7a655(0x24d)]();if(this['_SaveCoreSettings'][_0xc7a655(0x22b)]===undefined)this[_0xc7a655(0x24d)]();this[_0xc7a655(0x24c)]['autosaveEnabled']=_0x53077b;},Game_System[_0xba320c(0x1e4)]['getSaveDescription']=function(){const _0xda2527=_0xba320c;if(this[_0xda2527(0x24c)]===undefined)this[_0xda2527(0x24d)]();if(this[_0xda2527(0x24c)][_0xda2527(0x1f5)]===undefined)this[_0xda2527(0x24d)]();return this[_0xda2527(0x24c)][_0xda2527(0x1f5)];},Game_System[_0xba320c(0x1e4)][_0xba320c(0x29d)]=function(_0x3afade){const _0x38f199=_0xba320c;if(this[_0x38f199(0x24c)]===undefined)this[_0x38f199(0x24d)]();if(this[_0x38f199(0x24c)][_0x38f199(0x1f5)]===undefined)this[_0x38f199(0x24d)]();this[_0x38f199(0x24c)][_0x38f199(0x1f5)]=VisuMZ['SaveCore']['ParseTextCodes'](_0x3afade);},VisuMZ['SaveCore'][_0xba320c(0x2c3)]=function(_0x286740){const _0x4fb61d=_0xba320c;while(_0x286740[_0x4fb61d(0x27b)](/\\V\[(\d+)\]/gi)){_0x286740=_0x286740[_0x4fb61d(0x274)](/\\V\[(\d+)\]/gi,(_0xba8838,_0x50871f)=>$gameVariables[_0x4fb61d(0x2cf)](parseInt(_0x50871f)));}while(_0x286740[_0x4fb61d(0x27b)](/\\N\[(\d+)\]/gi)){_0x286740=_0x286740['replace'](/\\N\[(\d+)\]/gi,(_0x29e7a2,_0x38e0a9)=>Window_Base[_0x4fb61d(0x1e4)][_0x4fb61d(0x258)](parseInt(_0x38e0a9)));}while(_0x286740[_0x4fb61d(0x27b)](/\\P\[(\d+)\]/gi)){_0x286740=_0x286740[_0x4fb61d(0x274)](/\\P\[(\d+)\]/gi,(_0x58a729,_0x30d148)=>Window_Base[_0x4fb61d(0x1e4)][_0x4fb61d(0x184)](parseInt(_0x30d148)));}return _0x286740;},Game_System[_0xba320c(0x1e4)][_0xba320c(0x1b5)]=function(){const _0x538316=_0xba320c;if(this[_0x538316(0x24c)]===undefined)this[_0x538316(0x24d)]();if(this[_0x538316(0x24c)][_0x538316(0x194)]===undefined)this[_0x538316(0x24d)]();return this['_SaveCoreSettings']['savePicture'];},Game_System[_0xba320c(0x1e4)][_0xba320c(0x22c)]=function(_0x8e2b41){const _0x1bb5cc=_0xba320c;if(this[_0x1bb5cc(0x24c)]===undefined)this[_0x1bb5cc(0x24d)]();if(this[_0x1bb5cc(0x24c)]['savePicture']===undefined)this[_0x1bb5cc(0x24d)]();this[_0x1bb5cc(0x24c)][_0x1bb5cc(0x194)]=_0x8e2b41;},VisuMZ[_0xba320c(0x209)][_0xba320c(0x218)]=Game_System[_0xba320c(0x1e4)][_0xba320c(0x301)],Game_System[_0xba320c(0x1e4)]['savefileId']=function(){const _0x5e8d04=_0xba320c,_0x215a0c=StorageManager['saveStyle']();switch(_0x215a0c){case _0x5e8d04(0x24e):return VisuMZ['SaveCore']['Game_System_savefileId'][_0x5e8d04(0x17c)](this)||0x1;break;case'single':return 0x0;break;default:return VisuMZ[_0x5e8d04(0x209)][_0x5e8d04(0x218)]['call'](this);break;}},VisuMZ[_0xba320c(0x209)]['Game_System_onAfterLoad']=Game_System[_0xba320c(0x1e4)][_0xba320c(0x1dd)],Game_System[_0xba320c(0x1e4)][_0xba320c(0x1dd)]=function(){const _0x505a63=_0xba320c;VisuMZ[_0x505a63(0x209)][_0x505a63(0x283)][_0x505a63(0x17c)](this);if($gameMap&&Imported[_0x505a63(0x25c)])$gameMap[_0x505a63(0x1a5)]();const _0x25275a=VisuMZ[_0x505a63(0x209)][_0x505a63(0x24b)][_0x505a63(0x1fe)]['Duration'];setTimeout(VisuMZ[_0x505a63(0x209)][_0x505a63(0x179)][_0x505a63(0x1b3)](this),_0x25275a+0xa);},Game_Switches[_0xba320c(0x1e4)]['isGlobal']=function(_0x47b01e){const _0x2a4e06=_0xba320c;return $dataSystem[_0x2a4e06(0x1ca)][_0x47b01e]&&VisuMZ['GlobalSwitches']['includes'](_0x47b01e);},VisuMZ['SaveCore'][_0xba320c(0x182)]=Game_Switches[_0xba320c(0x1e4)][_0xba320c(0x2cf)],Game_Switches[_0xba320c(0x1e4)][_0xba320c(0x2cf)]=function(_0x565ea2){const _0x134203=_0xba320c;return this['isGlobal'](_0x565ea2)?this[_0x134203(0x1a6)](_0x565ea2):VisuMZ[_0x134203(0x209)][_0x134203(0x182)][_0x134203(0x17c)](this,_0x565ea2);},Game_Switches[_0xba320c(0x1e4)][_0xba320c(0x1a6)]=function(_0x5d7a03){const _0x25fb7a=_0xba320c;return ConfigManager[_0x25fb7a(0x29a)]=ConfigManager[_0x25fb7a(0x29a)]||[],!!ConfigManager[_0x25fb7a(0x29a)][_0x5d7a03];},VisuMZ['SaveCore'][_0xba320c(0x200)]=Game_Switches[_0xba320c(0x1e4)][_0xba320c(0x28c)],Game_Switches[_0xba320c(0x1e4)][_0xba320c(0x28c)]=function(_0x2b5223,_0x2f0b05){const _0x358ae6=_0xba320c;if(this[_0x358ae6(0x187)](_0x2b5223))this[_0x358ae6(0x183)](_0x2b5223,_0x2f0b05);VisuMZ[_0x358ae6(0x209)][_0x358ae6(0x200)][_0x358ae6(0x17c)](this,_0x2b5223,_0x2f0b05);},Game_Switches['prototype']['setGlobalValue']=function(_0x4a4b58,_0xb4e52f){const _0x4da078=_0xba320c;_0x4a4b58>0x0&&_0x4a4b58<$dataSystem['switches'][_0x4da078(0x1cc)]&&(ConfigManager[_0x4da078(0x29a)]=ConfigManager[_0x4da078(0x29a)]||[],ConfigManager[_0x4da078(0x29a)][_0x4a4b58]=_0xb4e52f,ConfigManager['save']());},Game_Variables[_0xba320c(0x1e4)][_0xba320c(0x187)]=function(_0x2786ea){const _0x153b4a=_0xba320c;return $dataSystem['variables'][_0x2786ea]&&VisuMZ['GlobalVariables'][_0x153b4a(0x206)](_0x2786ea);},VisuMZ[_0xba320c(0x209)][_0xba320c(0x285)]=Game_Variables['prototype'][_0xba320c(0x2cf)],Game_Variables[_0xba320c(0x1e4)][_0xba320c(0x2cf)]=function(_0x38b251){const _0x5f150c=_0xba320c;return this[_0x5f150c(0x187)](_0x38b251)?this['globalValue'](_0x38b251):VisuMZ[_0x5f150c(0x209)][_0x5f150c(0x285)][_0x5f150c(0x17c)](this,_0x38b251);},Game_Variables[_0xba320c(0x1e4)][_0xba320c(0x1a6)]=function(_0x806b80){const _0x732d8e=_0xba320c;return ConfigManager[_0x732d8e(0x232)]=ConfigManager['globalVariables']||[],ConfigManager[_0x732d8e(0x232)][_0x806b80]===undefined&&(ConfigManager[_0x732d8e(0x232)][_0x806b80]=0x0),ConfigManager[_0x732d8e(0x232)][_0x806b80];},VisuMZ[_0xba320c(0x209)][_0xba320c(0x2a7)]=Game_Variables[_0xba320c(0x1e4)][_0xba320c(0x28c)],Game_Variables[_0xba320c(0x1e4)][_0xba320c(0x28c)]=function(_0x10ff10,_0x388d24){const _0xfce7db=_0xba320c;if(this[_0xfce7db(0x187)](_0x10ff10))this[_0xfce7db(0x183)](_0x10ff10,_0x388d24);VisuMZ[_0xfce7db(0x209)][_0xfce7db(0x2a7)][_0xfce7db(0x17c)](this,_0x10ff10,_0x388d24);},Game_Variables[_0xba320c(0x1e4)][_0xba320c(0x183)]=function(_0x8d75,_0x4bed60){const _0x4e4749=_0xba320c;if(_0x8d75>0x0&&_0x8d75<$dataSystem['variables'][_0x4e4749(0x1cc)]){ConfigManager[_0x4e4749(0x232)]=ConfigManager[_0x4e4749(0x232)]||[];if(typeof _0x4bed60===_0x4e4749(0x306))_0x4bed60=Math['floor'](_0x4bed60);ConfigManager[_0x4e4749(0x232)][_0x8d75]=_0x4bed60,ConfigManager[_0x4e4749(0x27a)]();}},Game_Party[_0xba320c(0x1e4)]['svbattlersForSaveFile']=function(){const _0xcede34=_0xba320c;return this['battleMembers']()[_0xcede34(0x2fe)](_0x5db9f3=>_0x5db9f3['battlerName']());},Scene_Base[_0xba320c(0x1e4)][_0xba320c(0x2e3)]=function(_0x2a9161){const _0x2ab75a=_0xba320c,_0x51c3b3=VisuMZ[_0x2ab75a(0x209)][_0x2ab75a(0x24b)][_0x2ab75a(0x253)];switch(_0x2a9161){case _0x2ab75a(0x1ab):this[_0x2ab75a(0x230)]=!_0x51c3b3['AfterBattle'];break;case'transfer':if(!this['shouldAutosave']())return;this[_0x2ab75a(0x230)]=!_0x51c3b3[_0x2ab75a(0x273)];break;case _0x2ab75a(0x1c3):this[_0x2ab75a(0x230)]=!_0x51c3b3[_0x2ab75a(0x22a)];break;case _0x2ab75a(0x2b4):this['_bypassAutosave']=!_0x51c3b3[_0x2ab75a(0x239)];break;}},VisuMZ[_0xba320c(0x209)][_0xba320c(0x2b5)]=Scene_Base[_0xba320c(0x1e4)][_0xba320c(0x24f)],Scene_Base['prototype']['requestAutosave']=function(){const _0x17d9b4=_0xba320c;!this[_0x17d9b4(0x230)]&&VisuMZ[_0x17d9b4(0x209)][_0x17d9b4(0x2b5)][_0x17d9b4(0x17c)](this),this[_0x17d9b4(0x230)]=![];},Scene_Base[_0xba320c(0x1e4)][_0xba320c(0x28f)]=function(){const _0x5769ba=_0xba320c;return!DataManager[_0x5769ba(0x2a6)]()&&!DataManager['isEventTest']()&&$gameSystem[_0x5769ba(0x28f)]()&&(VisuMZ[_0x5769ba(0x209)][_0x5769ba(0x24b)][_0x5769ba(0x253)][_0x5769ba(0x1a8)]?$gameSystem[_0x5769ba(0x2f0)]():!![]);},Scene_Base[_0xba320c(0x1e4)][_0xba320c(0x1e8)]=function(){const _0x2fb678=_0xba320c;if(!ConfigManager['autosave'])return;this[_0x2fb678(0x2bc)]();},Scene_Base[_0xba320c(0x1e4)]['forceAutosave']=function(){const _0xb75de2=_0xba320c;$gameSystem[_0xb75de2(0x19d)](),this[_0xb75de2(0x28a)]=![];const _0x360009=StorageManager[_0xb75de2(0x22f)]();['file0',_0xb75de2(0x2df)]['includes'](_0x360009)&&DataManager[_0xb75de2(0x303)](0x0)[_0xb75de2(0x24a)](()=>this['onAutosaveSuccess']())[_0xb75de2(0x2db)](()=>this[_0xb75de2(0x269)]());if([_0xb75de2(0x17a),_0xb75de2(0x2df)][_0xb75de2(0x206)](_0x360009)){const _0x22d2a4=$gameSystem[_0xb75de2(0x301)]();_0x22d2a4>0x0&&DataManager['saveGame'](_0x22d2a4)[_0xb75de2(0x24a)](()=>this[_0xb75de2(0x2d2)]())['catch'](()=>this['onAutosaveFailure']());}this['_processingAutosave']=![];},VisuMZ[_0xba320c(0x209)][_0xba320c(0x1e3)]=Scene_Base[_0xba320c(0x1e4)]['onAutosaveSuccess'],Scene_Base[_0xba320c(0x1e4)][_0xba320c(0x2d2)]=function(){const _0x217a43=_0xba320c;if(this[_0x217a43(0x28a)])return;VisuMZ['SaveCore']['Scene_Base_onAutosaveSuccess'][_0x217a43(0x17c)](this),VisuMZ[_0x217a43(0x209)][_0x217a43(0x24b)][_0x217a43(0x253)][_0x217a43(0x20d)]['call'](this),this[_0x217a43(0x1f4)](!![]),this['_processingAutosave']=!![];},VisuMZ['SaveCore'][_0xba320c(0x2d6)]=Scene_Base[_0xba320c(0x1e4)]['onAutosaveFailure'],Scene_Base[_0xba320c(0x1e4)][_0xba320c(0x269)]=function(){const _0x3b5a52=_0xba320c;if(this[_0x3b5a52(0x28a)])return;VisuMZ[_0x3b5a52(0x209)][_0x3b5a52(0x2d6)][_0x3b5a52(0x17c)](this),VisuMZ['SaveCore'][_0x3b5a52(0x24b)][_0x3b5a52(0x253)][_0x3b5a52(0x2a0)]['call'](this),this[_0x3b5a52(0x1f4)](![]);},Scene_Base['prototype'][_0xba320c(0x296)]=function(){const _0x51a2ae=_0xba320c;if(this[_0x51a2ae(0x21f)])return;const _0x5bc0ba=this[_0x51a2ae(0x1c2)]();this[_0x51a2ae(0x21f)]=new Window_Base(_0x5bc0ba),this[_0x51a2ae(0x21f)]['openness']=0x0;},Scene_Base['prototype']['saveConfirmationWindowRect']=function(){const _0x46eea3=_0xba320c;return VisuMZ[_0x46eea3(0x209)][_0x46eea3(0x24b)]['SaveConfirm'][_0x46eea3(0x2ff)]['call'](this);},Scene_Base[_0xba320c(0x1e4)]['isSaveConfirmWindowEnabled']=function(){const _0x35438c=_0xba320c;return VisuMZ[_0x35438c(0x209)][_0x35438c(0x24b)]['SaveConfirm'][_0x35438c(0x241)];},Scene_Base[_0xba320c(0x1e4)]['openSaveConfirmationWindow']=function(_0x2a55bc,_0x11e7c2){const _0x27804f=_0xba320c;if(!this[_0x27804f(0x228)]())return this[_0x27804f(0x1bb)](_0x2a55bc);if(!this[_0x27804f(0x21f)])this['createSaveConfirmationWindow']();const _0x29f21e=this['_saveConfirmWindow'];this[_0x27804f(0x1e7)](_0x29f21e),this['addChild'](_0x29f21e),_0x29f21e[_0x27804f(0x1b6)](),_0x29f21e[_0x27804f(0x2ce)](),_0x29f21e[_0x27804f(0x290)]['clear']();let _0x31cad6='';_0x11e7c2?_0x31cad6=TextManager[_0x27804f(0x2b7)]:_0x31cad6=_0x2a55bc?TextManager[_0x27804f(0x1d9)]:TextManager[_0x27804f(0x246)];const _0x369cce=_0x29f21e[_0x27804f(0x279)](_0x31cad6)[_0x27804f(0x2d9)],_0x508b0a=(_0x29f21e['innerWidth']-_0x369cce)/0x2;_0x29f21e[_0x27804f(0x2e2)](_0x31cad6,_0x508b0a,0x0,_0x369cce);const _0x2ade4c=VisuMZ[_0x27804f(0x209)][_0x27804f(0x24b)][_0x27804f(0x1fe)][_0x27804f(0x2f6)];setTimeout(this[_0x27804f(0x1bb)][_0x27804f(0x1b3)](this,_0x2a55bc),_0x2ade4c);},Scene_Base[_0xba320c(0x1e4)][_0xba320c(0x23c)]=function(){const _0xe99011=_0xba320c;this[_0xe99011(0x2c8)](![],!![]);},Scene_Base['prototype'][_0xba320c(0x1bb)]=function(_0x4d39c3){const _0x510a00=_0xba320c;if(this['_saveConfirmWindow'])this[_0x510a00(0x21f)][_0x510a00(0x2c9)]();},Scene_Base['prototype'][_0xba320c(0x261)]=function(){const _0xaa4ec2=_0xba320c;if(this[_0xaa4ec2(0x23d)])return;const _0x406e5f=this[_0xaa4ec2(0x2d7)]();this[_0xaa4ec2(0x23d)]=new Window_AutosaveConfirm(_0x406e5f);},Scene_Base[_0xba320c(0x1e4)]['autosaveConfirmationWindowRect']=function(){const _0x17330d=_0xba320c,_0x2fcb94=this[_0x17330d(0x173)](),_0x15f28b=this['calcWindowHeight'](0x1,![]),_0x628077=Graphics['width']-_0x2fcb94,_0x20f40d=Graphics['height']-_0x15f28b;return new Rectangle(_0x628077,_0x20f40d,_0x2fcb94,_0x15f28b);},Scene_Base[_0xba320c(0x1e4)][_0xba320c(0x18f)]=function(){const _0x1fe8d3=_0xba320c;return VisuMZ[_0x1fe8d3(0x209)]['Settings'][_0x1fe8d3(0x2ea)][_0x1fe8d3(0x241)];},Scene_Base[_0xba320c(0x1e4)][_0xba320c(0x1f4)]=function(_0x2282de){const _0x2cfd0d=_0xba320c;if(!this[_0x2cfd0d(0x18f)]())return this[_0x2cfd0d(0x1f6)](_0x2282de);if(!this[_0x2cfd0d(0x23d)])this[_0x2cfd0d(0x261)]();const _0x5911c3=this[_0x2cfd0d(0x23d)];this[_0x2cfd0d(0x1e7)](_0x5911c3),this[_0x2cfd0d(0x1ef)](_0x5911c3),_0x5911c3[_0x2cfd0d(0x26e)](_0x2282de),_0x5911c3[_0x2cfd0d(0x1b0)]();const _0x528117=VisuMZ['SaveCore']['Settings'][_0x2cfd0d(0x2ea)][_0x2cfd0d(0x2f6)];setTimeout(this[_0x2cfd0d(0x1f6)][_0x2cfd0d(0x1b3)](this,_0x2282de),_0x528117);},Scene_Base[_0xba320c(0x1e4)][_0xba320c(0x1f6)]=function(_0x113287){const _0x45d193=_0xba320c;if(this[_0x45d193(0x23d)])this[_0x45d193(0x23d)][_0x45d193(0x265)]();},Scene_Base[_0xba320c(0x1e4)][_0xba320c(0x2b9)]=function(){},VisuMZ[_0xba320c(0x209)][_0xba320c(0x2ee)]=SceneManager[_0xba320c(0x17d)],SceneManager['snapForBackground']=function(){const _0x238165=_0xba320c;let _0x4430ed=0x0;this[_0x238165(0x257)]&&this['_scene'][_0x238165(0x23d)]&&(_0x4430ed=this[_0x238165(0x257)][_0x238165(0x23d)]['y'],this[_0x238165(0x257)][_0x238165(0x23d)]['y']=Graphics['height']*0x3),VisuMZ['SaveCore']['SceneManager_snapForBackground'][_0x238165(0x17c)](this),this[_0x238165(0x257)]&&this[_0x238165(0x257)][_0x238165(0x23d)]&&(this['_scene'][_0x238165(0x23d)]['y']=_0x4430ed);},VisuMZ[_0xba320c(0x209)][_0xba320c(0x22e)]=Scene_Title[_0xba320c(0x1e4)][_0xba320c(0x23a)],Scene_Title[_0xba320c(0x1e4)]['initialize']=function(){const _0x2e0e33=_0xba320c;VisuMZ[_0x2e0e33(0x209)]['Scene_Title_initialize']['call'](this),this['_loadSuccess']=![];},VisuMZ[_0xba320c(0x209)][_0xba320c(0x292)]=Scene_Title[_0xba320c(0x1e4)][_0xba320c(0x1b4)],Scene_Title[_0xba320c(0x1e4)][_0xba320c(0x1b4)]=function(){const _0x3d7cf9=_0xba320c;VisuMZ[_0x3d7cf9(0x209)][_0x3d7cf9(0x292)][_0x3d7cf9(0x17c)](this);if(this[_0x3d7cf9(0x178)])$gameSystem[_0x3d7cf9(0x1dd)]();},VisuMZ[_0xba320c(0x209)][_0xba320c(0x1d5)]=Scene_Title[_0xba320c(0x1e4)][_0xba320c(0x1e5)],Scene_Title['prototype'][_0xba320c(0x1e5)]=function(){const _0x8e6933=_0xba320c;StorageManager[_0x8e6933(0x2eb)]()===_0x8e6933(0x24e)?this[_0x8e6933(0x2ec)]():VisuMZ['SaveCore']['Scene_Title_commandNewGame']['call'](this);},Scene_Title[_0xba320c(0x1e4)][_0xba320c(0x2ec)]=function(){const _0x52c372=_0xba320c;DataManager[_0x52c372(0x297)](),$gameTemp[_0x52c372(0x2a1)]=!![],this[_0x52c372(0x28b)]['close'](),SceneManager['push'](Scene_Save);},VisuMZ[_0xba320c(0x209)]['Scene_Title_commandContinue']=Scene_Title['prototype'][_0xba320c(0x174)],Scene_Title[_0xba320c(0x1e4)][_0xba320c(0x174)]=function(){const _0x3f0c72=_0xba320c;StorageManager['saveStyle']()===_0x3f0c72(0x2bd)?this[_0x3f0c72(0x1a0)]():VisuMZ[_0x3f0c72(0x209)]['Scene_Title_commandContinue']['call'](this);},Scene_Title[_0xba320c(0x1e4)]['commandContinueSaveCoreSingle']=function(){const _0x1e17e7=_0xba320c;DataManager[_0x1e17e7(0x280)](0x0)[_0x1e17e7(0x24a)](()=>this[_0x1e17e7(0x298)]())['catch'](()=>this['onSaveCoreLoadFailure']());},Scene_Title[_0xba320c(0x1e4)][_0xba320c(0x298)]=function(){const _0x476336=_0xba320c;this[_0x476336(0x28b)][_0x476336(0x2c9)](),SoundManager[_0x476336(0x2e8)](),this[_0x476336(0x1d2)](),Scene_Load[_0x476336(0x1e4)][_0x476336(0x240)](),SceneManager['goto'](Scene_Map),this[_0x476336(0x178)]=!![],VisuMZ[_0x476336(0x209)][_0x476336(0x24b)][_0x476336(0x21c)][_0x476336(0x224)][_0x476336(0x17c)](this);},Scene_Title['prototype'][_0xba320c(0x2d0)]=function(){const _0x374c08=_0xba320c;SoundManager[_0x374c08(0x267)](),VisuMZ[_0x374c08(0x209)]['Settings'][_0x374c08(0x21c)][_0x374c08(0x216)][_0x374c08(0x17c)](this),this[_0x374c08(0x23c)]();},Scene_Title[_0xba320c(0x1e4)][_0xba320c(0x1bb)]=function(_0x126e3e){const _0x1fe82c=_0xba320c;Scene_Base[_0x1fe82c(0x1e4)][_0x1fe82c(0x1bb)]['call'](this,_0x126e3e),this[_0x1fe82c(0x28b)]['open'](),this[_0x1fe82c(0x28b)][_0x1fe82c(0x18d)]();},VisuMZ[_0xba320c(0x209)][_0xba320c(0x20e)]=Scene_Map[_0xba320c(0x1e4)][_0xba320c(0x1da)],Scene_Map[_0xba320c(0x1e4)][_0xba320c(0x1da)]=function(){const _0x3cfcc1=_0xba320c;VisuMZ['SaveCore']['Scene_Map_onMapLoaded'][_0x3cfcc1(0x17c)](this);if(SceneManager[_0x3cfcc1(0x1e1)](Scene_Menu))this[_0x3cfcc1(0x2e3)](_0x3cfcc1(0x2b4)),this[_0x3cfcc1(0x24f)]();else SceneManager['isPreviousScene'](Scene_Battle)&&(this[_0x3cfcc1(0x2e3)](_0x3cfcc1(0x1ab)),this['requestAutosave']());},VisuMZ[_0xba320c(0x209)]['Scene_Map_onTransferEnd']=Scene_Map[_0xba320c(0x1e4)][_0xba320c(0x2ed)],Scene_Map[_0xba320c(0x1e4)]['onTransferEnd']=function(){const _0x2562c6=_0xba320c;this[_0x2562c6(0x242)]()&&this[_0x2562c6(0x2e3)](_0x2562c6(0x170)),VisuMZ[_0x2562c6(0x209)]['Scene_Map_onTransferEnd'][_0x2562c6(0x17c)](this);},Scene_Map[_0xba320c(0x1e4)][_0xba320c(0x2b9)]=function(){const _0xf0aa76=_0xba320c;if($gameSystem[_0xf0aa76(0x252)])return;const _0x585f5b=$gameSystem[_0xf0aa76(0x301)]();if(StorageManager[_0xf0aa76(0x2eb)]()!==_0xf0aa76(0x2bd)&&_0x585f5b<=0x0)return;this[_0xf0aa76(0x2c4)]=![],$gameSystem[_0xf0aa76(0x204)](_0x585f5b),$gameSystem['onBeforeSave'](),$gameSystem[_0xf0aa76(0x252)]=!![],DataManager[_0xf0aa76(0x303)](_0x585f5b)[_0xf0aa76(0x24a)](()=>this[_0xf0aa76(0x238)]())[_0xf0aa76(0x2db)](()=>this[_0xf0aa76(0x1df)]()),$gameSystem[_0xf0aa76(0x252)]=undefined;},Scene_Map[_0xba320c(0x1e4)]['onSaveSuccess']=function(){const _0x1994a2=_0xba320c;SoundManager[_0x1994a2(0x264)](),VisuMZ[_0x1994a2(0x209)][_0x1994a2(0x24b)]['Save'][_0x1994a2(0x18e)][_0x1994a2(0x17c)](this),this[_0x1994a2(0x2c8)](!![]);},Scene_Map[_0xba320c(0x1e4)][_0xba320c(0x1df)]=function(){const _0x440be2=_0xba320c;SoundManager['playBuzzer'](),VisuMZ[_0x440be2(0x209)][_0x440be2(0x24b)][_0x440be2(0x21c)]['OnSaveFailureJS'][_0x440be2(0x17c)](this),this[_0x440be2(0x2c8)](![]);},Scene_Map[_0xba320c(0x1e4)][_0xba320c(0x1bb)]=function(_0x55285f){const _0x3fcda8=_0xba320c;Scene_Message[_0x3fcda8(0x1e4)][_0x3fcda8(0x1bb)][_0x3fcda8(0x17c)](this,_0x55285f),this[_0x3fcda8(0x2c4)]=!![];},VisuMZ[_0xba320c(0x209)][_0xba320c(0x1c6)]=Scene_Map[_0xba320c(0x1e4)][_0xba320c(0x2fb)],Scene_Map[_0xba320c(0x1e4)]['needsFadeIn']=function(){const _0x40e53a=_0xba320c;return VisuMZ[_0x40e53a(0x209)]['Scene_Map_needsFadeIn'][_0x40e53a(0x17c)](this)||SceneManager['isPreviousScene'](Scene_Title);},VisuMZ[_0xba320c(0x209)][_0xba320c(0x1c4)]=Scene_Menu['prototype'][_0xba320c(0x180)],Scene_Menu[_0xba320c(0x1e4)]['create']=function(){const _0x15c19b=_0xba320c;VisuMZ[_0x15c19b(0x209)][_0x15c19b(0x1c4)][_0x15c19b(0x17c)](this),SceneManager['isPreviousScene'](Scene_Map)&&(this[_0x15c19b(0x2e3)](_0x15c19b(0x1c3)),this[_0x15c19b(0x24f)]());},VisuMZ[_0xba320c(0x209)][_0xba320c(0x1fa)]=Scene_Menu[_0xba320c(0x1e4)][_0xba320c(0x1db)],Scene_Menu[_0xba320c(0x1e4)][_0xba320c(0x1db)]=function(){const _0x58ab2a=_0xba320c,_0x3e27cd=StorageManager[_0x58ab2a(0x2eb)]();switch(_0x3e27cd){case _0x58ab2a(0x24e):case _0x58ab2a(0x2bd):this['commandSaveLocked']();break;default:VisuMZ[_0x58ab2a(0x209)]['Scene_Menu_commandSave'][_0x58ab2a(0x17c)](this);break;}},Scene_Menu['prototype'][_0xba320c(0x233)]=function(){const _0x358895=_0xba320c,_0x485e52=$gameSystem['savefileId']();$gameSystem[_0x358895(0x204)](_0x485e52),$gameSystem[_0x358895(0x19d)](),DataManager[_0x358895(0x303)](_0x485e52)[_0x358895(0x24a)](()=>this[_0x358895(0x211)]())['catch'](()=>this[_0x358895(0x29c)]());},Scene_Menu[_0xba320c(0x1e4)]['onSaveCoreSaveSuccess']=function(){const _0x513041=_0xba320c;SoundManager[_0x513041(0x264)](),VisuMZ[_0x513041(0x209)]['Settings'][_0x513041(0x21c)][_0x513041(0x18e)]['call'](this),this[_0x513041(0x2c8)](!![]);},Scene_Menu['prototype'][_0xba320c(0x29c)]=function(){const _0xb118d=_0xba320c;SoundManager['playBuzzer'](),VisuMZ[_0xb118d(0x209)]['Settings'][_0xb118d(0x21c)][_0xb118d(0x289)]['call'](this),this[_0xb118d(0x2c8)](![]);},Scene_Menu['prototype'][_0xba320c(0x1bb)]=function(_0x1f0ed3){const _0x1aad26=_0xba320c;Scene_MenuBase['prototype']['closeSaveConfirmationWindow'][_0x1aad26(0x17c)](this,_0x1f0ed3),this[_0x1aad26(0x28b)][_0x1aad26(0x18d)]();},Scene_Battle['prototype'][_0xba320c(0x24f)]=function(){},VisuMZ[_0xba320c(0x209)][_0xba320c(0x20c)]=Scene_Options[_0xba320c(0x1e4)]['maxCommands'],Scene_Options[_0xba320c(0x1e4)]['maxCommands']=function(){const _0x511e4e=_0xba320c;let _0x147164=VisuMZ[_0x511e4e(0x209)]['Scene_Options_maxCommands'][_0x511e4e(0x17c)](this);const _0x414688=VisuMZ[_0x511e4e(0x209)]['Settings'];if(_0x414688[_0x511e4e(0x225)][_0x511e4e(0x2a5)]&&_0x414688[_0x511e4e(0x225)]['AdjustRect'])_0x147164++;return _0x147164;},Scene_Save['prototype'][_0xba320c(0x238)]=function(){const _0x52f041=_0xba320c;SoundManager['playSave'](),VisuMZ[_0x52f041(0x209)][_0x52f041(0x24b)][_0x52f041(0x21c)]['OnSaveSuccessJS']['call'](this),this[_0x52f041(0x17b)][_0x52f041(0x26d)](),this[_0x52f041(0x2c8)](!![]);},VisuMZ[_0xba320c(0x209)][_0xba320c(0x1f8)]=Scene_Save[_0xba320c(0x1e4)][_0xba320c(0x1df)],Scene_Save['prototype'][_0xba320c(0x1df)]=function(){const _0x4d72d3=_0xba320c;SoundManager['playBuzzer'](),VisuMZ[_0x4d72d3(0x209)]['Settings'][_0x4d72d3(0x21c)][_0x4d72d3(0x289)][_0x4d72d3(0x17c)](this),this[_0x4d72d3(0x2c8)](![]);},Scene_Save['prototype']['closeSaveConfirmationWindow']=function(_0x457af6){const _0x236230=_0xba320c;Scene_File[_0x236230(0x1e4)]['closeSaveConfirmationWindow'][_0x236230(0x17c)](this,_0x457af6),_0x457af6?this[_0x236230(0x1dc)]():this[_0x236230(0x1dc)]();},Scene_Save[_0xba320c(0x1e4)]['popScene']=function(){const _0x50c5b1=_0xba320c;$gameTemp[_0x50c5b1(0x2a1)]=![],Scene_File['prototype'][_0x50c5b1(0x2f8)][_0x50c5b1(0x17c)](this);},VisuMZ[_0xba320c(0x209)][_0xba320c(0x1ed)]=Scene_Save[_0xba320c(0x1e4)][_0xba320c(0x2f3)],Scene_Save[_0xba320c(0x1e4)][_0xba320c(0x2f3)]=function(){const _0xd98473=_0xba320c;return $gameTemp['_pickLockedSaveSlot']?TextManager[_0xd98473(0x203)]:VisuMZ[_0xd98473(0x209)][_0xd98473(0x1ed)][_0xd98473(0x17c)](this);},VisuMZ[_0xba320c(0x209)]['Scene_Save_executeSave']=Scene_Save[_0xba320c(0x1e4)]['executeSave'],Scene_Save[_0xba320c(0x1e4)][_0xba320c(0x2b2)]=function(_0x581461){const _0x547d99=_0xba320c;$gameTemp['_pickLockedSaveSlot']?this[_0x547d99(0x2b8)](_0x581461):VisuMZ[_0x547d99(0x209)][_0x547d99(0x2e1)][_0x547d99(0x17c)](this,_0x581461);},Scene_Save[_0xba320c(0x1e4)][_0xba320c(0x2b8)]=function(_0x3fe651){const _0x16446d=_0xba320c;$gameTemp[_0x16446d(0x2a1)]=![],SoundManager[_0x16446d(0x2e8)](),$gameSystem[_0x16446d(0x204)](_0x3fe651),this['fadeOutAll'](),SceneManager['goto'](Scene_Map);},VisuMZ[_0xba320c(0x209)][_0xba320c(0x1b1)]=Scene_Load[_0xba320c(0x1e4)][_0xba320c(0x2e7)],Scene_Load[_0xba320c(0x1e4)][_0xba320c(0x2e7)]=function(){const _0x448701=_0xba320c;VisuMZ[_0x448701(0x209)][_0x448701(0x1b1)]['call'](this),VisuMZ['SaveCore'][_0x448701(0x24b)][_0x448701(0x21c)][_0x448701(0x224)]['call'](this),setTimeout(VisuMZ['SaveCore']['RemoveSaveCoreCache']['bind'](this),0x3e8);},Scene_Load[_0xba320c(0x1e4)]['onLoadFailure']=function(){const _0x2e24fe=_0xba320c;SoundManager['playBuzzer'](),VisuMZ[_0x2e24fe(0x209)][_0x2e24fe(0x24b)][_0x2e24fe(0x21c)][_0x2e24fe(0x216)]['call'](this),this['loadFailureConfirmationWindow']();},Scene_Load[_0xba320c(0x1e4)][_0xba320c(0x1bb)]=function(_0x39247b){const _0x4a3838=_0xba320c;Scene_File[_0x4a3838(0x1e4)]['closeSaveConfirmationWindow'][_0x4a3838(0x17c)](this,_0x39247b),this[_0x4a3838(0x1dc)]();},VisuMZ[_0xba320c(0x209)]['RemoveSaveCoreCache']=function(){$gameSystem['_saveCorePluginCommandSave']=undefined;},ImageManager[_0xba320c(0x2af)]=ImageManager[_0xba320c(0x2af)]||0x9,ImageManager[_0xba320c(0x28e)]=ImageManager['svActorVertCells']||0x6;function _0x22dc(_0x1cdf6b,_0x5b42de){const _0x60f082=_0x60f0();return _0x22dc=function(_0x22dc76,_0x117221){_0x22dc76=_0x22dc76-0x16e;let _0x45f97b=_0x60f082[_0x22dc76];return _0x45f97b;},_0x22dc(_0x1cdf6b,_0x5b42de);}!Imported['VisuMZ_1_MainMenuCore']&&(Window_Base['prototype'][_0xba320c(0x1a7)]=function(_0x3643bc,_0x432c58,_0xbfdfba){const _0x560318=_0xba320c,_0x37c439=_0x3643bc['match'](/\$/i),_0x115f6e=ImageManager[_0x560318(0x1d6)](_0x3643bc),_0x366501=_0x115f6e[_0x560318(0x2d9)]/(_0x37c439?0x1:ImageManager['svActorHorzCells']),_0x4681dd=_0x115f6e[_0x560318(0x1f2)]/(_0x37c439?0x1:ImageManager[_0x560318(0x28e)]),_0x5a9840=0x0,_0x27144a=0x0;this['contents']['blt'](_0x115f6e,_0x5a9840,_0x27144a,_0x366501,_0x4681dd,_0x432c58-_0x366501/0x2,_0xbfdfba-_0x4681dd);});function _0x60f0(){const _0x4f4f8b=['[Year].[Month].[Date]\x20[Hour]:[Minute]:[Second]','drawDescription','gold','AutosaveType','closeSaveConfirmationWindow','innerWidth','ListRows','drawBackground','exit','latestSavefile','status','saveConfirmationWindowRect','callMenu','Scene_Menu_create','LargeFileDataJS','Scene_Map_needsFadeIn','ExtensionFmt','drawLargeStyleContents','faceName','switches','loadFace','length','653048cmipsc','VocabLockedSaveSlot','SaveMenu','getColorDataFromPluginParameters','currencyUnit','fadeOutAll','Text','6434690JFkIGa','Scene_Title_commandNewGame','loadSvActor','getDate','getFullYear','saveSuccess','onMapLoaded','commandSave','activateListWindow','onAfterLoad','menuStyle','onSaveFailure','round','isPreviousScene','VocabSaveFailure','Scene_Base_onAutosaveSuccess','prototype','commandNewGame','loadCharacter','removeChild','executeAutosave','push','onDatabaseLoaded','forageTestKey','VisuMZ_1_MessageCore','Scene_Save_helpWindowText','LocalMode','addChild','getHours','itemPadding','height','innerHeight','openAutosaveConfirmationWindow','saveDescription','closeAutosaveConfirmationWindow','gradientFillRect','Scene_Save_onSaveFailure','min','Scene_Menu_commandSave','indexToSavefileId','ARRAYJSON','{{%1}}','SaveConfirm','SvBattlerWidth','Game_Switches_setValue','AutosaveRequest','addCommand','pickLockedSaveSlot','setSavefileId','latestSavefileId','includes','isEnabled','drawSvBattlerSprites','SaveCore','855669QVAiDe','drawBoxStyleFileData','Scene_Options_maxCommands','OnAutosaveSuccessJS','Scene_Map_onMapLoaded','#%1','DataManager_createGameObjects','onSaveCoreSaveSuccess','drawCurrencyValue','file0','textColor','drawTitle','OnLoadFailureJS','drawTimestamp','Game_System_savefileId','padStart','drawListStyleContents','constructor','Save','ListContentsJS','drawVerticalStyleFileData','_saveConfirmWindow','GlobalVariables','LargeRows','members','FilenameFmt','OnLoadSuccessJS','AutosaveOption','AutosaveForce','maxBattleMembers','isSaveConfirmWindowEnabled','AutosaveExecute','AfterMenuCall','autosaveEnabled','setSavePicture','autosaveSuccess','Scene_Title_initialize','autosaveType','_bypassAutosave','drawFileData','globalVariables','commandSaveLocked','addGeneralOptions','%1\x20is\x20incorrectly\x20placed\x20on\x20the\x20plugin\x20list.\x0aIt\x20is\x20a\x20Tier\x20%2\x20plugin\x20placed\x20over\x20other\x20Tier\x20%3\x20plugins.\x0aPlease\x20reorder\x20the\x20plugin\x20list\x20from\x20smallest\x20to\x20largest\x20tier\x20numbers.','ListFileDataJS','KeyFmt','onSaveSuccess','AfterExitMenu','initialize','drawLargeStyleFileData','loadFailureConfirmationWindow','_autosaveConfirmWindow','isLocalMode','faces','reloadMapIfUpdated','Enable','shouldAutosave','numVisibleRows','picture','left','saveFailure','ConfigManager_makeData','addSaveCoreCommands','ARRAYSTRUCT','then','Settings','_SaveCoreSettings','initSaveCore','locked','requestAutosave','ARRAYNUM','drawBoxStyleContents','_saveCorePluginCommandSave','Autosave','saveMenuSvBattlerWidth','characters','drawCenteredPicture','_scene','actorName','drawItem','drawContents','center','VisuMZ_1_EventsMoveCore','box','clear','AutosaveEnable','setMode','createAutosaveConfirmationWindow','Window_SavefileList_setMode','SaveCurrentSlot','playSave','fadeOut','getTimestamp','playBuzzer','dimColor2','onAutosaveFailure','changeTextColor','VisuMZ_0_CoreEngine','ActorGraphic','refresh','setSetSuccess','gameId','drawActorFaces','characterName','advanced','AfterTransfer','replace','actorStyle','Window_Options_addGeneralOptions','BoxCols','3101770PFSTIN','textSizeEx','save','match','21PxhDuL','right','fileDirectoryPath','setWordWrap','loadGame','format','DataManager_loadAllSavefileImages','Game_System_onAfterLoad','vertical','Game_Variables_value','addLoadListener','%1\x20is\x20missing\x20a\x20required\x20plugin.\x0aPlease\x20install\x20%2\x20into\x20the\x20Plugin\x20Manager.','ConvertParams','OnSaveFailureJS','_processingAutosave','_commandWindow','setValue','getScreenPosition','svActorVertCells','isAutosaveEnabled','contents','LatestColor','Scene_Title_terminate','timestamp','version','ConfigManager_applyData','createSaveConfirmationWindow','setupNewGame','onSaveCoreLoadSuccess','max','globalSwitches','drawText','onSaveCoreSaveFailure','setSaveDescription','optAutosave','Filename','OnAutosaveFailureJS','_pickLockedSaveSlot','updateFade','drawListStyleFileData','LargeCols','AddOption','isBattleTest','Game_Variables_setValue','resetWordWrap','AutosaveMaxCount','VertCols','description','forageKey','MaxSaveFiles','makeSavefileInfo','svActorHorzCells','ARRAYSTR','variables','executeSave','drawPicture','exitMenu','Scene_Base_requestAutosave','selectSavefile','loadFailure','startNewGameLockedSave','saveCurrentSlot','windowPadding','drawVerticalStyleContents','forceAutosave','single','createGameObjects','ScreenPosition','split','updatePosition','_colorCache','ParseTextCodes','_active','drawCurrency','36KWJNvG','BoxContentsJS','openSaveConfirmationWindow','close','addSaveCoreAutosaveCommand','filter','Default','registerCommand','resetFontSettings','value','onSaveCoreLoadFailure','opacity','onAutosaveSuccess','sprite','applyData','process_VisuMZ_SaveCore_Settings','Scene_Base_onAutosaveFailure','autosaveConfirmationWindowRect','filePath','width','BoxRows','catch','latestSave','ARRAYEVAL','VocabAutosaveFailure','both','SaveDescription','Scene_Save_executeSave','drawTextEx','determineAutosaveBypass','Scene_Boot_onDatabaseLoaded','playtime','autosave','onLoadSuccess','playLoad','75220hdCAzd','AutosaveConfirm','saveStyle','commandNewGameSaveCoreLocked','onTransferEnd','SceneManager_snapForBackground','loadAllSavefileImages','isSaveEnabled','drawFace','isEventTest','helpWindowText','VertContentsJS','parse','Duration','DataManager_makeSavefileInfo','popScene','name','5352348mdkKfQ','needsFadeIn','isAutosaveCompatible','SaveMenuStyle','map','ConfirmRect','getSeconds','savefileId','VocabSaveSuccess','saveGame','return\x200','svbattlers','number','createContents','ceil','changePaintOpacity','contentsBack','transfer','maxCols','TestKey','mainCommandWidth','commandContinue','savefileInfo','drawContentsLoaded','VocabAutosaveSuccess','_loadSuccess','RemoveSaveCoreCache','current','_listWindow','call','snapForBackground','saveMenuSpriteWidth','update','create','_success','Game_Switches_value','setGlobalValue','partyMemberName','faceWidth','6315648wIPhxY','isGlobal','autosaveFailure','contentsOpacity','blt','process_VisuMZ_SaveCore_Switches_Variables','toUpperCase','activate','OnSaveSuccessJS','isAutosaveConfirmWindowEnabled','JSON','dimColor1','%1\x27s\x20version\x20does\x20not\x20match\x20plugin\x27s.\x20Please\x20update\x20it\x20in\x20the\x20Plugin\x20Manager.','drawActorSprites','savePicture','MakeSavefileInfoJS','inBattle','autosaveOption','isNwjs','_fadeSpeed','makeSavename','setFadeSpeed','battlerName','onBeforeSave','MAX_BATTLE_MEMBERS','makeData','commandContinueSaveCoreSingle','NUM','SavePicture','large','_savefileId','clearEventCache','globalValue','drawSvActor','RequestsRequireSaveEnable','drawCharacter','GlobalSwitches','battle','_stored_latestSavefile','trim','7HaTvCk','Game_System_initialize','fadeIn','Scene_Load_onLoadSuccess','loadPicture','bind','terminate','getSavePicture','open'];_0x60f0=function(){return _0x4f4f8b;};return _0x60f0();};VisuMZ[_0xba320c(0x209)][_0xba320c(0x276)]=Window_Options['prototype'][_0xba320c(0x234)],Window_Options[_0xba320c(0x1e4)]['addGeneralOptions']=function(){const _0x311f55=_0xba320c;VisuMZ[_0x311f55(0x209)][_0x311f55(0x276)][_0x311f55(0x17c)](this),this[_0x311f55(0x248)]();},Window_Options['prototype'][_0xba320c(0x248)]=function(){const _0x1b7f74=_0xba320c;VisuMZ[_0x1b7f74(0x209)][_0x1b7f74(0x24b)][_0x1b7f74(0x225)]['AddOption']&&this[_0x1b7f74(0x2ca)]();},Window_Options[_0xba320c(0x1e4)][_0xba320c(0x2ca)]=function(){const _0x5e5285=_0xba320c,_0x4b99d5=TextManager[_0x5e5285(0x197)],_0x1dc703=_0x5e5285(0x2e6);this[_0x5e5285(0x202)](_0x4b99d5,_0x1dc703);};function Window_AutosaveConfirm(){const _0x25e6f6=_0xba320c;this[_0x25e6f6(0x23a)](...arguments);}Window_AutosaveConfirm[_0xba320c(0x1e4)]=Object[_0xba320c(0x180)](Window_Base[_0xba320c(0x1e4)]),Window_AutosaveConfirm[_0xba320c(0x1e4)][_0xba320c(0x21b)]=Window_AutosaveConfirm,Window_AutosaveConfirm['prototype']['initialize']=function(_0x108e22){const _0x24455b=_0xba320c;this[_0x24455b(0x199)]=0x0,Window_Base['prototype']['initialize']['call'](this,_0x108e22),this[_0x24455b(0x2d1)]=0x0,this[_0x24455b(0x189)]=0x0;},Window_AutosaveConfirm[_0xba320c(0x1e4)]['drawBackground']=function(){const _0x345c03=_0xba320c,_0x170841=0x0,_0x490ee7=0x0,_0xf59d59=this['innerWidth'],_0x113939=this[_0x345c03(0x1f3)],_0x252685=ColorManager[_0x345c03(0x191)](),_0x3533e4=ColorManager[_0x345c03(0x268)](),_0x2ccfaa=_0xf59d59/0x2;this[_0x345c03(0x290)][_0x345c03(0x1f7)](_0x170841,_0x490ee7,_0x2ccfaa,_0x113939,_0x3533e4,_0x252685),this[_0x345c03(0x290)]['gradientFillRect'](_0x170841+_0x2ccfaa,_0x490ee7,_0x2ccfaa,_0x113939,_0x252685,_0x3533e4);},Window_AutosaveConfirm['prototype'][_0xba320c(0x26e)]=function(_0x191aed){const _0x396abe=_0xba320c;this[_0x396abe(0x181)]=_0x191aed,this[_0x396abe(0x26d)]();},Window_AutosaveConfirm[_0xba320c(0x1e4)][_0xba320c(0x26d)]=function(){const _0xcf73df=_0xba320c;this[_0xcf73df(0x290)][_0xcf73df(0x25e)]();const _0x15c94f=this['_success']?TextManager[_0xcf73df(0x22d)]:TextManager[_0xcf73df(0x188)],_0x2c1080=Math[_0xcf73df(0x308)](this[_0xcf73df(0x279)](_0x15c94f)[_0xcf73df(0x2d9)]);this[_0xcf73df(0x2d9)]=_0x2c1080+($gameSystem[_0xcf73df(0x2ba)]()+this[_0xcf73df(0x1f1)]())*0x2,this[_0xcf73df(0x2c1)](),this[_0xcf73df(0x307)]();const _0x6e338a=Math['floor']((this[_0xcf73df(0x1bc)]-_0x2c1080)/0x2);this[_0xcf73df(0x1be)](),this['drawTextEx'](_0x15c94f,_0x6e338a,0x0,_0x2c1080);},Window_AutosaveConfirm['prototype'][_0xba320c(0x28d)]=function(){const _0x41c52c=_0xba320c;return VisuMZ[_0x41c52c(0x209)][_0x41c52c(0x24b)][_0x41c52c(0x2ea)][_0x41c52c(0x2bf)];},Window_AutosaveConfirm['prototype'][_0xba320c(0x2c1)]=function(){const _0x1b4698=_0xba320c,_0x48cc92=this['getScreenPosition']();if(_0x48cc92[_0x1b4698(0x27b)](/upper/i))this['y']=-0x1*$gameSystem[_0x1b4698(0x2ba)]();else _0x48cc92[_0x1b4698(0x27b)](/lower/i)?this['y']=Graphics[_0x1b4698(0x1f2)]-this[_0x1b4698(0x1f2)]+$gameSystem[_0x1b4698(0x2ba)]():this['y']=(Graphics[_0x1b4698(0x1f2)]-this['height'])/0x2;if(_0x48cc92['match'](/left/i))this['x']=-0x1*$gameSystem[_0x1b4698(0x2ba)]();else _0x48cc92[_0x1b4698(0x27b)](/right/i)?this['x']=Graphics[_0x1b4698(0x2d9)]-this['width']+$gameSystem[_0x1b4698(0x2ba)]():this['x']=(Graphics[_0x1b4698(0x2d9)]-this[_0x1b4698(0x2d9)])/0x2;this['x']=Math[_0x1b4698(0x1e0)](this['x']),this['y']=Math['round'](this['y']);},Window_AutosaveConfirm[_0xba320c(0x1e4)][_0xba320c(0x17f)]=function(){const _0x146a6b=_0xba320c;Window_Base[_0x146a6b(0x1e4)][_0x146a6b(0x17f)]['call'](this);if(this[_0x146a6b(0x199)]!==0x0)this[_0x146a6b(0x2a2)]();},Window_AutosaveConfirm['prototype'][_0xba320c(0x2a2)]=function(){const _0xbf4947=_0xba320c;this[_0xbf4947(0x189)]+=this['_fadeSpeed'];if(this['contentsOpacity']>=0xff||this[_0xbf4947(0x189)]<=0x0)this[_0xbf4947(0x19b)](0x0);},Window_AutosaveConfirm[_0xba320c(0x1e4)][_0xba320c(0x19b)]=function(_0x3e1ceb){this['_fadeSpeed']=_0x3e1ceb;},Window_AutosaveConfirm['prototype'][_0xba320c(0x1b0)]=function(){const _0x9e5de9=_0xba320c;this[_0x9e5de9(0x19b)](0x10);},Window_AutosaveConfirm[_0xba320c(0x1e4)][_0xba320c(0x265)]=function(){const _0x1c3488=_0xba320c;this[_0x1c3488(0x19b)](-0x10);},VisuMZ[_0xba320c(0x209)][_0xba320c(0x262)]=Window_SavefileList['prototype'][_0xba320c(0x260)],Window_SavefileList[_0xba320c(0x1e4)][_0xba320c(0x260)]=function(_0x2bddfe,_0x488d47){const _0xf2fc80=_0xba320c;if(StorageManager[_0xf2fc80(0x22f)]()===_0xf2fc80(0x17a))_0x488d47=![];if($gameTemp['_pickLockedSaveSlot'])_0x488d47=![];VisuMZ[_0xf2fc80(0x209)][_0xf2fc80(0x262)]['call'](this,_0x2bddfe,_0x488d47);},Window_SavefileList[_0xba320c(0x1e4)][_0xba320c(0x243)]=function(){const _0x4551c3=_0xba320c,_0x2c8d00=VisuMZ[_0x4551c3(0x209)][_0x4551c3(0x24b)]['SaveMenu'],_0x3c971c=this[_0x4551c3(0x1de)]();switch(_0x3c971c){case _0x4551c3(0x284):return _0x2c8d00['VertRows'];break;case'box':return _0x2c8d00[_0x4551c3(0x2da)];break;case _0x4551c3(0x1a3):return _0x2c8d00[_0x4551c3(0x221)];break;default:return _0x2c8d00[_0x4551c3(0x1bd)];break;}},Window_SavefileList[_0xba320c(0x1e4)][_0xba320c(0x171)]=function(){const _0x4e55ce=_0xba320c,_0x220eb1=VisuMZ[_0x4e55ce(0x209)][_0x4e55ce(0x24b)]['SaveMenu'],_0x18ea4d=this[_0x4e55ce(0x1de)]();switch(_0x18ea4d){case _0x4e55ce(0x284):return _0x220eb1[_0x4e55ce(0x2aa)];break;case _0x4e55ce(0x25d):return _0x220eb1[_0x4e55ce(0x277)];break;case'large':return _0x220eb1[_0x4e55ce(0x2a4)];break;default:return _0x220eb1['ListCols'];break;}},Window_SavefileList[_0xba320c(0x1e4)][_0xba320c(0x2a8)]=function(){const _0x1836f0=_0xba320c;Imported['VisuMZ_1_MessageCore']&&Window_Selectable[_0x1836f0(0x1e4)][_0x1836f0(0x2a8)]['call'](this);},Window_SavefileList[_0xba320c(0x1e4)][_0xba320c(0x27f)]=function(_0x2ce563){const _0x18fb0b=_0xba320c;return Imported[_0x18fb0b(0x1ec)]?Window_Selectable['prototype'][_0x18fb0b(0x27f)][_0x18fb0b(0x17c)](this,_0x2ce563):'';},Window_SavefileList[_0xba320c(0x1e4)]['actorStyle']=function(){const _0xc80266=_0xba320c;return VisuMZ[_0xc80266(0x209)][_0xc80266(0x24b)][_0xc80266(0x26c)];},Window_SavefileList[_0xba320c(0x1e4)][_0xba320c(0x1de)]=function(){const _0x20f7eb=_0xba320c;return VisuMZ[_0x20f7eb(0x209)][_0x20f7eb(0x24b)][_0x20f7eb(0x2fd)];},Window_SavefileList[_0xba320c(0x1e4)][_0xba320c(0x2b6)]=function(_0x509453){const _0x4ae51e=_0xba320c,_0x494ee0=Math[_0x4ae51e(0x299)](0x0,this['savefileIdToIndex'](_0x509453));this['smoothSelect'](_0x494ee0);},Window_SavefileList[_0xba320c(0x1e4)][_0xba320c(0x259)]=function(_0x410da5){const _0x1f86ea=_0xba320c,_0x3a8b98=this[_0x1f86ea(0x1fb)](_0x410da5),_0x1cd5c0=DataManager[_0x1f86ea(0x175)](_0x3a8b98);if(_0x1cd5c0)_0x1cd5c0[_0x1f86ea(0x301)]=_0x3a8b98;this['_savefileId']=_0x3a8b98;const _0x1c7bf9=this['itemRect'](_0x410da5);this['resetFontSettings'](),this[_0x1f86ea(0x16e)](this[_0x1f86ea(0x207)](_0x3a8b98)),this[_0x1f86ea(0x25a)](_0x1cd5c0,_0x1c7bf9);},Window_SavefileList[_0xba320c(0x1e4)][_0xba320c(0x215)]=function(_0x58e3eb,_0x3c0b7b,_0x28cdef){const _0x1feb33=_0xba320c;_0x58e3eb===0x0?this[_0x1feb33(0x29b)](TextManager[_0x1feb33(0x2e6)],_0x3c0b7b,_0x28cdef,0xb4):this[_0x1feb33(0x29b)](TextManager['file']+'\x20'+_0x58e3eb,_0x3c0b7b,_0x28cdef,0xb4);},Window_SavefileList[_0xba320c(0x1e4)]['drawLatestMarker']=function(_0x268430,_0x9e381d,_0x5049bd){const _0x3e023d=_0xba320c;if(_0x268430===0x0||DataManager[_0x3e023d(0x205)]()!==_0x268430)return;const _0x1b1656=TextManager['latestSave'];this[_0x3e023d(0x26a)](ColorManager[_0x3e023d(0x1c0)]()),this[_0x3e023d(0x29b)](_0x1b1656,_0x9e381d,_0x5049bd,0xb4);},Window_SavefileList['prototype']['drawActors']=function(_0xce94d3,_0x1936fb,_0x4244ac,_0x2ea37a,_0x36c999){const _0x42cca5=_0xba320c;if(!_0xce94d3['characters'])return;const _0x5898e0=this[_0x42cca5(0x275)]();switch(_0x5898e0){case'face':this[_0x42cca5(0x270)](_0xce94d3,_0x1936fb,_0x4244ac,_0x2ea37a,_0x36c999);break;case _0x42cca5(0x2d3):this[_0x42cca5(0x193)](_0xce94d3,_0x1936fb,_0x4244ac,_0x2ea37a,_0x36c999);break;case'svbattler':this['drawSvBattlerSprites'](_0xce94d3,_0x1936fb,_0x4244ac,_0x2ea37a,_0x36c999);break;default:break;}},Window_SavefileList[_0xba320c(0x1e4)]['drawActorFaces']=function(_0x2c2e40,_0x210294,_0x4aa4a8,_0x32a8e8,_0x271724){const _0x2d438f=_0xba320c;let _0x48adb4=Math[_0x2d438f(0x299)](_0x2c2e40[_0x2d438f(0x23f)][_0x2d438f(0x1cc)],Scene_File[_0x2d438f(0x19e)]);const _0x3e5d81=Math[_0x2d438f(0x1f9)](ImageManager[_0x2d438f(0x185)],Math['floor'](_0x32a8e8/_0x48adb4));_0x210294=_0x210294+Math['round']((_0x32a8e8-_0x48adb4*_0x3e5d81)/0x2);for(const _0x1ce317 of _0x2c2e40[_0x2d438f(0x23f)]){this[_0x2d438f(0x2f1)](_0x1ce317[0x0],_0x1ce317[0x1],_0x210294,_0x4aa4a8+0x1,_0x3e5d81,_0x271724-0x2),_0x210294+=_0x3e5d81;}},ImageManager[_0xba320c(0x17e)]=VisuMZ[_0xba320c(0x209)][_0xba320c(0x24b)][_0xba320c(0x1cf)]['SpriteWidth'],ImageManager[_0xba320c(0x254)]=VisuMZ[_0xba320c(0x209)][_0xba320c(0x24b)][_0xba320c(0x1cf)][_0xba320c(0x1ff)],Window_SavefileList['prototype']['drawActorSprites']=function(_0x6ae742,_0xbc1289,_0x2ac333,_0x485a5d,_0x3ac70c){const _0x3fcb6f=_0xba320c;let _0x2f9b3c=Math[_0x3fcb6f(0x299)](_0x6ae742['characters'][_0x3fcb6f(0x1cc)],Scene_File[_0x3fcb6f(0x19e)]);const _0x44d4ee=ImageManager['saveMenuSpriteWidth'];_0xbc1289=_0xbc1289+Math['round']((_0x485a5d-_0x2f9b3c*_0x44d4ee)/0x2)+_0x44d4ee/0x2,_0x2ac333=_0x2ac333+_0x3ac70c-0x8;for(const _0x57e297 of _0x6ae742[_0x3fcb6f(0x255)]){this[_0x3fcb6f(0x1a9)](_0x57e297[0x0],_0x57e297[0x1],_0xbc1289,_0x2ac333),_0xbc1289+=_0x44d4ee;}},Window_SavefileList[_0xba320c(0x1e4)][_0xba320c(0x208)]=function(_0x41c545,_0x46c0ec,_0x2e8d15,_0x29c213,_0x5ee0b7){const _0x4de040=_0xba320c;if(!_0x41c545[_0x4de040(0x305)])return this['drawActorSprites'](_0x41c545,_0x46c0ec,_0x2e8d15,_0x29c213,_0x5ee0b7);let _0x62a00f=Math['max'](_0x41c545[_0x4de040(0x305)][_0x4de040(0x1cc)],Scene_File['MAX_BATTLE_MEMBERS']);const _0x5e8d16=ImageManager[_0x4de040(0x254)];_0x46c0ec=_0x46c0ec+Math['round']((_0x29c213-_0x62a00f*_0x5e8d16)/0x2)+_0x5e8d16/0x2,_0x2e8d15=_0x2e8d15+_0x5ee0b7-0x8;for(const _0x49ec25 of _0x41c545['svbattlers']){this[_0x4de040(0x1a7)](_0x49ec25,_0x46c0ec,_0x2e8d15),_0x46c0ec+=_0x5e8d16;}},Window_SavefileList[_0xba320c(0x1e4)][_0xba320c(0x2b3)]=function(_0x3dd4bf,_0x33ae06,_0x1f89dc,_0x3598c4,_0x3347bb,_0x270c05){const _0x371d4c=_0xba320c;if(_0x3dd4bf==='')return;_0x33ae06+=0x2,_0x1f89dc+=0x2,_0x3598c4-=0x4,_0x3347bb-=0x4;const _0x54b652=ImageManager[_0x371d4c(0x1b2)](_0x3dd4bf),_0x54c178=_0x54b652[_0x371d4c(0x2d9)],_0x16603e=_0x54b652[_0x371d4c(0x1f2)],_0x834d38=Math[_0x371d4c(0x1f9)](_0x3598c4/_0x54c178,_0x3347bb/_0x16603e,_0x270c05?0x1:0x3e8),_0x22c7d0=Math[_0x371d4c(0x308)](_0x54b652[_0x371d4c(0x2d9)]*_0x834d38),_0x21eae9=Math['ceil'](_0x54b652[_0x371d4c(0x1f2)]*_0x834d38);this[_0x371d4c(0x16f)][_0x371d4c(0x18a)](_0x54b652,0x0,0x0,_0x54c178,_0x16603e,_0x33ae06,_0x1f89dc,_0x22c7d0,_0x21eae9);},Window_SavefileList['prototype'][_0xba320c(0x256)]=function(_0x3aa5d6,_0x4ce403,_0x43707c,_0x18fdca,_0x4885ff,_0x3e15f7){const _0x2e2584=_0xba320c;if(_0x3aa5d6==='')return;_0x4ce403+=0x2,_0x43707c+=0x2,_0x18fdca-=0x4,_0x4885ff-=0x4;const _0x1d546d=ImageManager[_0x2e2584(0x1b2)](_0x3aa5d6),_0x59d368=_0x1d546d['width'],_0x144043=_0x1d546d[_0x2e2584(0x1f2)],_0x538c06=Math[_0x2e2584(0x1f9)](_0x18fdca/_0x59d368,_0x4885ff/_0x144043,_0x3e15f7?0x1:0x3e8),_0x491893=Math[_0x2e2584(0x308)](_0x1d546d['width']*_0x538c06),_0xd961a8=Math[_0x2e2584(0x308)](_0x1d546d[_0x2e2584(0x1f2)]*_0x538c06);_0x4ce403+=(_0x18fdca-_0x491893)/0x2,_0x43707c+=(_0x4885ff-_0xd961a8)/0x2,this[_0x2e2584(0x16f)][_0x2e2584(0x18a)](_0x1d546d,0x0,0x0,_0x59d368,_0x144043,_0x4ce403,_0x43707c,_0x491893,_0xd961a8);},Window_SavefileList[_0xba320c(0x1e4)]['drawPlaytime']=function(_0x341cbc,_0xa801dd,_0x114d24,_0xace5e6,_0x35bc24){const _0x3bc9ba=_0xba320c;_0x341cbc[_0x3bc9ba(0x2e5)]&&(_0x35bc24=_0x35bc24||_0x3bc9ba(0x245),this['drawText'](_0x341cbc[_0x3bc9ba(0x2e5)],_0xa801dd,_0x114d24,_0xace5e6,_0x35bc24));},Window_SavefileList[_0xba320c(0x1e4)][_0xba320c(0x217)]=function(_0x254627,_0xce3231,_0xf668fb,_0x502427,_0x24794c){const _0x44f97f=_0xba320c;if(_0x254627[_0x44f97f(0x293)]){_0x24794c=_0x24794c||_0x44f97f(0x245);let _0x1703bc=this[_0x44f97f(0x266)](_0x254627);Imported[_0x44f97f(0x26b)]&&this['useDigitGrouping']()&&(_0x1703bc=_0x44f97f(0x1fd)[_0x44f97f(0x281)](_0x1703bc)),this['drawText'](_0x1703bc,_0xce3231,_0xf668fb,_0x502427,_0x24794c);}},Window_SavefileList[_0xba320c(0x1e4)]['getTimestamp']=function(_0x210fc4){const _0x10d612=_0xba320c,_0x5797d7=_0x210fc4['timestamp'],_0x1f067b=new Date(_0x5797d7);let _0x495f00=_0x10d612(0x1b7);_0x495f00=_0x495f00[_0x10d612(0x274)](/\[YEAR\]/gi,'%1'),_0x495f00=_0x495f00[_0x10d612(0x274)](/\[MONTH\]/gi,'%2'),_0x495f00=_0x495f00[_0x10d612(0x274)](/\[DATE\]/gi,'%3'),_0x495f00=_0x495f00['replace'](/\[HOUR\]/gi,'%4'),_0x495f00=_0x495f00['replace'](/\[MINUTE\]/gi,'%5'),_0x495f00=_0x495f00[_0x10d612(0x274)](/\[SECOND\]/gi,'%6');let _0x21bd8f=String(_0x1f067b[_0x10d612(0x1d8)]())[_0x10d612(0x2c0)]('')['join']('​'),_0x1cfaa6=String(_0x1f067b['getMonth']()+0x1),_0x13ee54=String(_0x1f067b[_0x10d612(0x1d7)]())['padStart'](0x2,'0'),_0x3858c5=String(_0x1f067b[_0x10d612(0x1f0)]())[_0x10d612(0x219)](0x2,'0'),_0x10a4ad=String(_0x1f067b['getMinutes']())[_0x10d612(0x219)](0x2,'0'),_0x4d44c4=String(_0x1f067b[_0x10d612(0x300)]())[_0x10d612(0x219)](0x2,'0'),_0x56ae47=_0x495f00[_0x10d612(0x281)](_0x21bd8f,_0x1cfaa6,_0x13ee54,_0x3858c5,_0x10a4ad,_0x4d44c4);return _0x56ae47;},Window_SavefileList[_0xba320c(0x1e4)][_0xba320c(0x2c5)]=function(_0xb17e6c,_0x3d2b5f,_0x201a19,_0x36e061){const _0x203435=_0xba320c;if(_0xb17e6c[_0x203435(0x1b9)]===undefined)return;const _0x25ab43=_0xb17e6c[_0x203435(0x1b9)],_0x2dc7c9=TextManager[_0x203435(0x1d1)];Window_SavefileList['prototype'][_0x203435(0x212)][_0x203435(0x17c)](this,_0x25ab43,_0x2dc7c9,_0x3d2b5f,_0x201a19,_0x36e061);},Window_SavefileList[_0xba320c(0x1e4)][_0xba320c(0x1b8)]=function(_0x390021,_0x8bea7f,_0x3cb4b3,_0x497655,_0x5224e3){const _0xa7150f=_0xba320c;if(_0x390021[_0xa7150f(0x2ab)]){const _0x56e716=this[_0xa7150f(0x279)](_0x390021[_0xa7150f(0x2ab)])[_0xa7150f(0x2d9)];_0x5224e3=_0x5224e3||_0xa7150f(0x245);if(_0x5224e3===_0xa7150f(0x27d))_0x8bea7f=_0x8bea7f+_0x497655-_0x56e716;else _0x5224e3===_0xa7150f(0x25b)&&(_0x8bea7f=_0x8bea7f+(_0x497655-_0x56e716)/0x2);this[_0xa7150f(0x2e2)](_0x390021[_0xa7150f(0x2ab)],_0x8bea7f,_0x3cb4b3,_0x497655);}},Window_SavefileList[_0xba320c(0x1e4)][_0xba320c(0x25a)]=function(_0x567268,_0x54e59f){const _0x172baf=_0xba320c;if(_0x567268){const _0x219bf6=ImageManager[_0x172baf(0x1b2)](_0x567268[_0x172baf(0x244)]||'');_0x219bf6[_0x172baf(0x286)](this[_0x172baf(0x176)][_0x172baf(0x1b3)](this,_0x567268,_0x54e59f));}else this[_0x172baf(0x231)](this[_0x172baf(0x1a4)],_0x54e59f);},Window_SavefileList['prototype'][_0xba320c(0x176)]=function(_0x5df8c0,_0x1df187){const _0x41778c=_0xba320c,_0x582d3b=this['menuStyle']();switch(_0x582d3b){case _0x41778c(0x284):this[_0x41778c(0x2bb)](_0x5df8c0,_0x1df187);break;case'box':this[_0x41778c(0x251)](_0x5df8c0,_0x1df187);break;case'large':this[_0x41778c(0x1c8)](_0x5df8c0,_0x1df187);break;default:this[_0x41778c(0x21a)](_0x5df8c0,_0x1df187);break;}this[_0x41778c(0x2ce)]();const _0x82efaf=_0x5df8c0[_0x41778c(0x301)];this[_0x41778c(0x231)](_0x82efaf,_0x1df187);},Window_SavefileList['prototype'][_0xba320c(0x231)]=function(_0x178f8f,_0x329c3f){const _0x2ed468=_0xba320c,_0x1f7163=this[_0x2ed468(0x1de)]();switch(_0x1f7163){case _0x2ed468(0x284):this[_0x2ed468(0x21e)](_0x178f8f,_0x329c3f);break;case'box':this[_0x2ed468(0x20b)](_0x178f8f,_0x329c3f);break;case _0x2ed468(0x1a3):this[_0x2ed468(0x23b)](_0x178f8f,_0x329c3f);break;default:this[_0x2ed468(0x2a3)](_0x178f8f,_0x329c3f);break;}},Window_SavefileList['prototype']['drawListStyleContents']=function(_0x2c361b,_0x5d6b05){const _0x21feda=_0xba320c;VisuMZ[_0x21feda(0x209)]['Settings']['SaveMenu'][_0x21feda(0x21d)][_0x21feda(0x17c)](this,_0x2c361b,_0x5d6b05);},Window_SavefileList['prototype'][_0xba320c(0x2bb)]=function(_0x5420e4,_0x419a0e){const _0x5d7a=_0xba320c;VisuMZ[_0x5d7a(0x209)][_0x5d7a(0x24b)][_0x5d7a(0x1cf)][_0x5d7a(0x2f4)][_0x5d7a(0x17c)](this,_0x5420e4,_0x419a0e);},Window_SavefileList[_0xba320c(0x1e4)]['drawBoxStyleContents']=function(_0x4c1e30,_0x144c22){const _0x32b6f7=_0xba320c;VisuMZ['SaveCore'][_0x32b6f7(0x24b)][_0x32b6f7(0x1cf)][_0x32b6f7(0x2c7)]['call'](this,_0x4c1e30,_0x144c22);},Window_SavefileList[_0xba320c(0x1e4)]['drawLargeStyleContents']=function(_0x5eb9e7,_0x10ab9a){const _0x206547=_0xba320c;VisuMZ['SaveCore'][_0x206547(0x24b)]['SaveMenu']['LargeContentsJS'][_0x206547(0x17c)](this,_0x5eb9e7,_0x10ab9a);},Window_SavefileList[_0xba320c(0x1e4)][_0xba320c(0x2a3)]=function(_0x35d695,_0x183e52){const _0xf33f3a=_0xba320c;VisuMZ[_0xf33f3a(0x209)][_0xf33f3a(0x24b)][_0xf33f3a(0x1cf)][_0xf33f3a(0x236)][_0xf33f3a(0x17c)](this,_0x35d695,_0x183e52);},Window_SavefileList[_0xba320c(0x1e4)][_0xba320c(0x21e)]=function(_0xf75ac6,_0x4748f6){const _0x35f240=_0xba320c;VisuMZ[_0x35f240(0x209)][_0x35f240(0x24b)][_0x35f240(0x1cf)]['VertFileDataJS'][_0x35f240(0x17c)](this,_0xf75ac6,_0x4748f6);},Window_SavefileList[_0xba320c(0x1e4)][_0xba320c(0x20b)]=function(_0x116687,_0x4e3a62){const _0x1fa5b5=_0xba320c;VisuMZ[_0x1fa5b5(0x209)]['Settings'][_0x1fa5b5(0x1cf)]['BoxFileDataJS'][_0x1fa5b5(0x17c)](this,_0x116687,_0x4e3a62);},Window_SavefileList[_0xba320c(0x1e4)][_0xba320c(0x23b)]=function(_0x17fd1d,_0x15b52f){const _0x377297=_0xba320c;VisuMZ[_0x377297(0x209)][_0x377297(0x24b)]['SaveMenu'][_0x377297(0x1c5)]['call'](this,_0x17fd1d,_0x15b52f);};