//=============================================================================
// VisuStella MZ - Items & Equips Core
// VisuMZ_1_ItemsEquipsCore.js
//=============================================================================

var Imported = Imported || {};
Imported.VisuMZ_1_ItemsEquipsCore = true;

var VisuMZ = VisuMZ || {};
VisuMZ.ItemsEquipsCore = VisuMZ.ItemsEquipsCore || {};
VisuMZ.ItemsEquipsCore.version = 1.59;

//=============================================================================
 /*:
 * @target MZ
 * @plugindesc [RPG Maker MZ] [Tier 1] [Version 1.59] [ItemsEquipsCore]
 * @author VisuStella
 * @url http://www.yanfly.moe/wiki/Items_and_Equips_Core_VisuStella_MZ
 * @orderAfter VisuMZ_0_CoreEngine
 *
 * @help
 * ============================================================================
 * Introduction
 * ============================================================================
 *
 * The Items & Equips Core makes improvements to the RPG Maker MZ item and
 * equipment dedicated scenes (including the shop) and how they're handled.
 * From more item categories, better parameter control, rulings, and more, game
 * devs are able to take control over key aspects of their game's items.
 *
 * Features include all (but not limited to) the following:
 *
 * * Modifying the appearances to the Item Scene, Equip Scene, and Shop Scene.
 * * Categorizing items in unique and multiple categories.
 * * Item Scene and Shop Scene will now display detailed information on items.
 * * NEW! marker can be displayed over recently acquired items in-game.
 * * Equipment notetags to adjust parameters past the editor limitations.
 * * Equipment Rulings to adjust what slot types can and can't be unequipped
 *   and/or optimized.
 * * Equipment Type Handling offers more control over equipment loadouts.
 * * Items sold in shops can be hidden/shown based on Switches.
 * * Items sold in shops can have varying prices adjusted by notetags.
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
 * Major Changes: New Hard-Coded Features
 * ============================================================================
 *
 * This plugin adds some new hard-coded features to RPG Maker MZ's functions.
 * The following is a list of them.
 *
 * ---
 *
 * Equipment Type Handling
 *
 * - Characters will no longer have one universal equipment slot setting.
 * Classes can have different equipment type loadouts, made possible through
 * the usage of notetags. Also, equipment types of matching names would be
 * treated as the same type, where previously, they would be different types.
 * This means if you have two "Accessory" slots, be it in the form of notetags
 * or through the Database > Types tab, they can both equip the same type of
 * accessories.
 *
 * - The Change Equip event command is now updated to reflect this new change.
 * When processing an equip change, the slot changed will go to the first
 * empty slot of matching type. If all of the actor's matching slot types are
 * equipped, then the equip will replace the last slot available.
 *
 * ---
 *
 * Shop Status Window
 *
 * - The Status Window found in the Shop Scene was originally barren and did
 * not display much information at all. This is changed through this plugin's
 * new features. While the contents of the Shop Status Window can be customized
 * through the Plugin Parameters, it is a change that cannot be reversed and
 * for the better since it gives players the much needed information revolving
 * around the game's items.
 *
 * ---
 *
 * Core Engine Compatibility: Modern Controls
 *
 * - If the VisuStella Core Engine is added to your game with Modern Controls
 * enabled, then the Item Menu Scene, Equip Menu Scene, and Shop Menu Scene's
 * controls will be changed a bit.
 *
 * - The Item Menu Scene will automatically have the Item List Window active,
 * with using the Left/Right (for single column) or Page Up/Page Down (for
 * multi-columns) to navigate between the Item Categories. Similar will occur
 * when trying to sell items in the Shop Menu Scene.
 *
 * - The Equip Menu Scene will automatically have the Equip Slots Window active
 * and only activate the command window upon moving up to it.
 *
 * ---
 *
 * ============================================================================
 * VisuStella MZ Compatibility
 * ============================================================================
 *
 * While this plugin is compatible with the majority of the VisuStella MZ
 * plugin library, it is not compatible with specific plugins or specific
 * features. This section will highlight the main plugins/features that will
 * not be compatible with this plugin or put focus on how the make certain
 * features compatible.
 * 
 * ---
 * 
 * VisuMZ_1_BattleCore
 * 
 * Changing the "Damage Multiplier" or "Healing Multiplier" vocabulary for the
 * Item and Equip Core's Shop Status Window is not done with the Item and Equip
 * Core's Plugin Parameters if you have the Battle Core installed.
 * 
 * Instead, go to Battle Core's Plugin Parameters, Damage Settings, Damage
 * Styles, and adjust the style's version of the "Damage Multiplier" or
 * "Healing Multiplier" text instead.
 * 
 * Why does this work this way? Because not all damage styles work off
 * "Multipliers" so in order for it to convey the proper message to the player,
 * each damage style has its own vocabulary to be more accurate.
 * 
 * In case you forget about that, when you visit the Item and Equip Core's
 * plugin parameters for these, it should also remind you in the parameter's
 * description on where to change it.
 * 
 * ---
 *
 * VisuMZ_2_WeaponSwapSystem
 *
 * The custom equip slots feature from the VisuStella MZ Items and Equips Core
 * allowed you to add in extra weapon slots. This is now curated up to a max
 * of one weapon slot per character. This needs to be done to make the Weapon
 * Swap System viable.
 *
 * ---
 *
 * ============================================================================
 * Notetags
 * ============================================================================
 *
 * The following are notetags that have been added through this plugin. These
 * notetags will not work with your game if this plugin is OFF or not present.
 * 
 * ---
 *
 * === General ===
 * 
 * These notetags affect the Items, Weapons, and Armors on a general scale.
 *
 * ---
 *
 * <Max: x>
 *
 * - Used for: Item, Weapon, Armor Notetags
 * - Determines the maximum quantity that can be held for this item.
 * - Replace 'x' with a number value to determine the maximum amount.
 *
 * ---
 *
 * <Color: x>
 * <Color: #rrggbb>
 *
 * - Used for: Item, Weapon, Armor, Skill Notetags
 * - Determines the color of the object inside the in-game menus.
 * - Replace 'x' with a number value depicting a window text color.
 * - Replace 'rrggbb' with a hex color code for a more custom color.
 *
 * ---
 *
 * <Category: x>
 *
 * - Used for: Item, Weapon, Armor Notetags
 * - Arranges items into certain/multiple categories to work with the Category
 *   Plugin Parameter setting: "Category:x".
 * - Replace 'x' with a category name to mark this item as.
 *
 * ---
 *
 * <Categories>
 *  x
 *  x
 * </Categories>
 *
 * - Used for: Item, Weapon, Armor Notetags
 * - Arranges items into certain/multiple categories to work with the Category
 *   Plugin Parameter setting: "Category:x".
 * - Replace each 'x' with a category name to mark this item as.
 *
 * ---
 * 
 * <Conserve: x%>
 * 
 * - Used for: Item
 * - Gives the item a percent chance when used to not consume the item.
 * - Replace 'x' with a number representing the percent chance to successfully
 *   conserve the item.
 * - If an item cannot be consumed, conserve chance will be 100% regardless.
 * 
 * ---
 * 
 * <ID Sort Priority: x>
 * 
 * - Used for: Item, Weapon, and Armor Notetags
 * - Used for Scene_Item, Scene_Equip, Scene_Battle, and Scene_Shop's sell
 *   option (only when selling).
 * - Changes sorting priority by ID for item, weapon, or armor to 'x'. 
 *   - Default priority level is '50'.
 * - Items, weapons, and armors with higher priority values will be sorted
 *   higher up on the list while lower values will be lower on the list.
 * 
 * ---
 *
 * === Item Accessibility Notetags ===
 *
 * The following notetags allow you to choose when items can/cannot be used
 * based on switches.
 *
 * ---
 *
 * <Enable Switch: x>
 *
 * <Enable All Switches: x,x,x>
 * <Enable Any Switches: x,x,x>
 *
 * - Used for: Item Notetags
 * - Determines the enabled status of the item based on switches.
 * - Replace 'x' with the switch ID to determine the item's enabled status.
 * - If 'All' notetag variant is used, item will be disabled until all
 *   switches are ON. Then, it would be enabled.
 * - If 'Any' notetag variant is used, item will be enabled if any of the
 *   switches are ON. Otherwise, it would be disabled.
 *
 * ---
 *
 * <Disable Switch: x>
 *
 * <Disable All Switches: x,x,x>
 * <Disable Any Switches: x,x,x>
 *
 * - Used for: Item Notetags
 * - Determines the enabled status of the item based on switches.
 * - Replace 'x' with the switch ID to determine the item's enabled status.
 * - If 'All' notetag variant is used, item will be enabled until all switches
 *   are ON. Then, it would be disabled.
 * - If 'Any' notetag variant is used, item will be disabled if any of the
 *   switches are ON. Otherwise, it would be enabled.
 *
 * ---
 *
 * === JavaScript Notetags: Item Accessibility ===
 *
 * The following are notetags made for users with JavaScript knowledge to
 * determine if an item can be accessible by code.
 *
 * ---
 *
 * <JS Item Enable>
 *  code
 *  code
 *  enabled = code;
 * </JS Item Enable>
 *
 * - Used for: Item Notetags
 * - Determines the enabled status of the item based on JavaScript code.
 * - If the actor this is disabled for is the only party member, it will not be
 *   visible in the item list unless the VisuStella Battle Core is installed.
 *   - If the VisuStella Battle Core is installed, then all battle scope items
 *     will be visible even if they're disabled.
 * - Replace 'code' to determine the type enabled status of the item.
 * - The 'enabled' variable returns a boolean (true/false) to determine if the
 *   item will be enabled or not.
 * - The 'user' variable refers to the user with the item.
 * - The 'item' variable refers to the item being checked.
 * - All other item conditions must be met in order for this to code to count.
 *
 * ---
 *
 * === Equipment Notetags ===
 *
 * The following notetags provide equipment-related effects from deciding what
 * equip slots can be given to classes to the base parameter changes asigned
 * to weapons and armors.
 *
 * ---
 *
 * <Equip Slots>
 *  slotName
 *  slotName
 *  slotName
 * </Equip Slots>
 *
 * - Used for: Class Notetags
 * - Changes the equipment slot loadout for any actor who is that class.
 * - Replace 'slotName' with an Equipment Type name from Database > Types.
 *   This is case-sensitive.
 * - Insert or remove as many "slotName" equipment types as needed.
 *
 * ---
 *
 * <param: +x>
 * <param: -x>
 *
 * - Used for: Weapon, Armor Notetags
 * - Changes the base parameter value for the equip item.
 * - Replace 'param' with any of the following: 'MaxHP', 'MaxMP', 'ATK', 'DEF',
 *   'MAT', 'MDF', 'AGI', or 'LUK' to change that specific parameter's value.
 *   - These notetags do NOT work with X Parameters, S Parameters, or any
 *     custom parameters. These notetags ONLY work with the base parameters.
 * - Replace 'x' with a number value to set the parameter value to.
 * - This allows you to bypass the Database Editor's number limitations.
 *
 * ---
 * 
 * <Equip Copy Limit: x>
 * 
 * - Used for: Weapon, Armor Notetags
 * - Sets a maximum number of copies that the actor can wear of this equipment.
 * - Replace 'x' with a number value to determine the copy limit.
 * - This can be bypassed using Event Commands and/or Script Calls.
 * - Usage Example: Actors can only equip one copy of the "One-of-a-Kind Ring"
 *   on at any time despite having empty accessory slots because the ring has a
 *   <Equip Copy Limit: 1> notetag.
 * 
 * ---
 * 
 * <Equip Weapon Type Limit: x>
 * 
 * - Used for: Weapon
 * - This weapon cannot be equipped with other weapons of the same type once
 *   the limited amount has been reached.
 * - Replace 'x' with a number value to determine the weapon type limit.
 * - This can be bypassed using Event Commands and/or Script Calls.
 * - Usage Example: A dualwielding warrior who can only equip one sword and a
 *   dagger but never two swords or two daggers because the swords and daggers
 *   all have the <Equip Weapon Type Limit: 1> notetags on them.
 * 
 * ---
 * 
 * <Equip Armor Type Limit: x>
 * 
 * - Used for: Armor
 * - This armor cannot be equipped with other armors of the same type once the
 *   limited amount has been reached.
 * - Replace 'x' with a number value to determine the armor type limit.
 * - This can be bypassed using Event Commands and/or Script Calls.
 * - Usage Example: People cannot equip more than two glove accessories on at a
 *   time because the glove is a "Glove" armor-type and each glove item has the
 *   <Equip Armor Type Limit: 2> notetags on them.
 * 
 * ---
 * 
 * <Party Artifact>
 * <Troop Artifact>
 * 
 * <Stackable Party Artifact>
 * <Stackable Troop Artifact>
 * 
 * - Used for: Armor
 * - This armor cannot be equipped at all. However, by simply being in the
 *   party's inventory, its parameter bonuses and traits will be applied
 *   globally throughout the whole party or troop (depending on the notetag).
 * - Add both notetags to affect both groups.
 * - The normal versions of the notetag is only applied once regardless of the
 *   number of copies are found in the party's inventory.
 * - The stackable versions of the notetag will have the bonuses and traits
 *   stacked multiple times relative to the number of copies found in the
 *   party's inventory.
 * - This item will NOT be added during the setup phase for Battle Tests.
 *   - If you want to add the item, do it manually.
 * 
 * ---
 * 
 * <Equip For Class Only: x>
 * <Equip For Classes Only: x, x, x>
 * <Equip For Class Only: name>
 * <Equip For Classes Only: name, name, name>
 * 
 * - Used for: Weapon, Armor Notetags
 * - This piece of equipment can only be worn by members with 'x' as the main
 *   class. If there are multiple classes listed, at least one of them need to
 *   be the actor's main class.
 * - Replace 'x' with a number representing the ID of the class required.
 * - For the 'name' variant, replace 'name' with the name of the required class
 *   the actor needs to have in order to equip this object.
 * 
 * ---
 * 
 * <Equip Requirements>
 *  requirement
 *  requirement
 *  requirement
 * </Equip Requirements>
 * 
 * - Used for: Weapon, Armor Notetags
 * - Defines a requirement(s) for the actor to meet in order for the equip item
 *   to be equippable.
 * - Failure to meet these requirements will cause the equipment to unequip
 *   automatically.
 *   - Keep in mind that in some cases, this will not happen immediately.
 *     Things like switches will require the actor to meet its cache clear
 *     in order to trigger the automatic unequip.
 *   - Some ways to trigger a cache clear would be to change the actor's HP/MP,
 *     or adding and then removing a state for the actor (preferrably an unused
 *     state that has no real effect).
 * - Replace 'requirement' with one of the settings bellow:
 * - Add multiple 'requirement' lines for more requirements.
 * 
 *   Requirements:
 *
 *   param > x
 *   param >= x
 *   param === x
 *   param <= x
 *   param < x
 *   - Replace 'param' with 'level', 'maxhp', 'maxmp', 'atk', 'def', 'mat',
 *     'mdf', 'agi', or 'luk'.
 *   - This will make the piece of equipment require the actor's base parameter
 *     to be greater than (>), greater than or equal to (>=), equal to (===),
 *     less than or equal to (<=), or less than (<).
 *   - This is NOT the value for the total parameter, only the base parameter.
 *   - The base parameter is calculated by the user's class parameter value and
 *     any bonuses received through permanent stat increases.
 *
 *   learned skill: x
 *   learned skill: name
 *   - This will make the piece of equipment require the actor to have learned
 *     skill 'x'. 
 *   - If 'name' is used, priority will be given to the skill with the highest
 *     ID in the database.
 *   - The actor needs to have LEARNED the skill. This means that if you have
 *     added a skill to the actor's kit through a trait, it will not count.
 *
 *   switch: x
 *   - This will require switch X to be on.
 *   - If it isn't, the piece of equipment cannot be worn.
 *   - Insert multiple of these to add more switches that are are required to
 *     be on.
 * 
 *   ***NOTE 1***
 *   There is no "class: x" for these equip requirements. Instead, use the
 *   <Equip For Class Only: x> notetags.
 * 
 *   ***NOTE 2***
 *   For those wondering where "unique only" is, that does not exist in this
 *   plugin. Instead, use the <Equip Copy Limit: x> notetag listed above.
 * 
 *   Example A:
 * 
 *     <Equip Requirements>
 *     level >= 20
 *     </Equip Requirements>
 * 
 *     - Requires the user to be at least level 20 in order to equip.
 * 
 *   Example B:
 * 
 *     <Equip Requirements>
 *     atk >= 50
 *     def <= 50
 *     </Equip Requirements>
 *     - Requires the user have at least 50 base ATK to equip.
 *     - Requires the user to be under 50 base DEF to equip.
 * 
 * ---
 * 
 * <Added EType: x>
 * <Added ETypes: x, x, x>
 * 
 * - Used for: Armor Notetags
 * - This is for armors only and does NOT work with weapons!
 * - Allows a piece of armor to belong to multiple ETypes. This means a glove
 *   can be equipped as "Armgear" or as an "Accessory" if you so choose.
 * - Replace 'x' with a number representing the ID of the EType you wish to add
 *   to the list of ETypes.
 *   - Insert multiple 'x' entries to add more than one EType ID.
 * 
 * ---
 * 
 * <Cursed>
 * 
 * - Used for: Weapon, Armor Notetags
 * - If this weapon or armor is equipped, it cannot manually be removed by the
 *   player until it is purified.
 * - To remove it, it must be done by event commands, script calls, or through
 *   the Purify-related Plugin Commands provided by this plugin.
 * - Once purified, the weapon or armor will become unequipped unless it has a
 *   purify transformation.
 *   - If the newly transformed weapon/armor is equippable, it will remain in
 *     the actor's equipment slots.
 * - If you are using VisuMZ_2_WeaponSwapSystem, weapons cannot become cursed
 *   in order to allow free weapon swapping. Weaponry will not be cursed
 *   if VisuMZ_2_WeaponSwapSystem is installed.
 * 
 * ---
 * 
 * <Purify Transform: id>
 * <Purify Transform: name>
 * 
 * - Used for: Weapon, Armor Notetags
 * - If this notetag is present on a <Cursed> weapon or armor, then upon the
 *   actor receiving purification, the weapon or armor will transform into a
 *   different item.
 * - Replace 'id' with a number representing the transformed weapon/armor's ID.
 * - Replace 'name' with text representing the transformed weapon/armor's name.
 * - Weapons can only transform into weapons.
 * - Armors can only transform into armors.
 * 
 * ---
 *
 * === JavaScript Notetags: Equipment ===
 *
 * The following are notetags made for users with JavaScript knowledge to
 * adjust the parameter through code.
 *
 * ---
 *
 * <JS Parameters>
 *  MaxHP = code;
 *  MaxMP = code;
 *  ATK = code;
 *  DEF = code;
 *  MAT = code;
 *  MDF = code;
 *  AGI = code;
 *  LUK = code;
 * </JS Parameters>
 *
 * - Used for: Weapon, Armor Notetags
 * - Uses JavaScript to determine the values for the basic parameters based on
 *   the code used to calculate its value.
 * - The variables 'MaxHP', 'MaxMP', 'ATK', 'DEF', 'MAT', 'MDF', 'AGI', and
 *   'LUK' are used to determine the finalized value of the parameter. This
 *   variable is case sensitive.
 * - If a parameter is not present, its value will be treated as +0.
 * 
 * '''WARNING!''' If you are trying to calculate a value based off a full
 * parameter value, such as "ATK = user.atk * 0.10", it's going to break and
 * will cause an infinite loop. Use base parameter values instead.
 *
 * ---
 *
 * === Status Window Notetags ===
 *
 * The following notetags will affect the Shop Status Window info. If for any
 * reason the data that is displayed is not to your liking or insufficient,
 * you can change it up using the following notetags.
 *
 * ---
 *
 * <Status Info>
 *  key: data
 *  key: data
 *  key: data
 * </Status Info>
 *
 * - Used for: Skill, Item, Weapon, Armor Notetags
 * - If you do not like the generated data that's displayed, you can change it
 *   using this notetag to display what you want.
 * - Replace 'key' with one of the following for skills and items:
 *   - Consumable
 *   - Quantity
 *   - Occasion
 *   - Scope
 *   - Speed
 *   - Success Rate
 *   - Repeat
 *   - Hit Type
 *   - Element
 *   - Damage Multiplier
 *   - HP Recovery
 *   - MP Recovery
 *   - TP Recovery
 *   - HP Damage
 *   - MP Damage
 *   - TP Damage
 *   - User TP Gain
 *   - Added Effects
 *   - Removed Effects
 * - Replace 'key' with one of the following for weapons and armors:
 *   - 'MaxHP', 'MaxMP', 'ATK', 'DEF', 'MAT', 'MDF', 'AGI', or 'LUK'
 *   - For those with VisuMZ_0_CoreEngine:
 *     - 'HIT', 'EVA', 'CRI', 'CEV', 'MEV', 'MRF', 'CNT', 'HRG', 'MRG', 'TRG'
 *     - 'TGR', 'GRD', 'REC', 'PHA', 'MCR', 'TCR', 'PDR', 'MDR', 'FDR', 'EXR'
 *   - Only relevant if the Draw Style for equipment is "classic" or "double".
 * - Replace 'data' with the text data you want to visually appear. You may use
 *   text codes for this.
 * - This only affects info entries that are already visible and won't make
 *   other categories suddenly appear.
 * - For clarity regarding "Damage Multiplier" and "HP Recovery"/"HP Damage":
 *   - "Damage Multiplier" refers to the amount determined by damage formulas.
 *   - "HP Recovery"/"HP Damage" refers to the "Recover HP" database effect.
 *   - Likewise, the same will apply to "MP Recovery"/"MP Damage" if the damage
 *     formula type is to deal MP recovery/damage instead.
 * - Insert or remove as many "key: data" lines as needed.
 *
 * ---
 *
 * <Custom Status Info>
 *  key: data
 *  key: data
 *  key: data
 * </Custom Status Info>
 *
 * - Used for: Skill, Item, Weapon, Armor Notetags
 * - If you want custom categories and data to be displayed for your items that
 *   aren't provided by the Shop Status Window Info to begin with, you can use
 *   this notetag to add in your own entries.
 *   - When used with weapon or armor database objects, this information is
 *     only relevant if the Draw Style for equipment is "classic" or "double".
 * - Replace 'key' with text of the exact label you want. You may use text
 *   codes for this.
 * - Replace 'data' with text of the exact text data you want. You may use text
 *   codes for this.
 * - Insert or remove as many "key: data" lines as needed.
 *
 * ---
 * 
 * <Status Style: Compare>
 * <Status Style: Classic>
 * <Status Style: Double>
 *
 * - Used for: Weapon, Armor Notetags
 * - Changes up the way the shop status window displays data for this database
 *   object in particular.
 *     - Compare - Compares selected equip to equipped gear
 *       - Lists all main party actors
 *       - Displays the parameter differences when equipped
 *       - Calculates custom JS values
 *     - Classic - Shows basic parameters of selected equip
 *       - Involves no actors, only shows the item's stats
 *       - Shows weapon or armor specific parameters
 *       - Does not show custom JS values as those are calculated per actor
 *       - Does not show custom parameters as those are calculated per actor
 *       - Use <Status Info> and <Custom Status Info> notetags to overwrite or
 *         add custom data to classic equip data
 *     - Double - Shows basic parameters in double columns
 *       - Involves no actors, only shows the item's stats
 *       - Shows weapon or armor specific parameters
 *       - Does not show custom JS values as those are calculated per actor
 *       - Does not show custom parameters as those are calculated per actor
 *       - Use <Status Info> and <Custom Status Info> notetags to overwrite or
 *         add custom data to classic equip data
 * 
 * ---
 * 
 * <Custom Status Parameters: name, name, name>
 * 
 * - Used for: Weapon, Armor Notetags
 * - Requires VisuMZ_0_CoreEngine!
 *   - This will not work otherwise!
 * - Customize which parameters are displayed for this equipment object's shop
 *   status window.
 *   - This ONLY applies to the shop status window and not other windows.
 * - Replace 'name' with any of the following to display custom parameters:
 *   - 'MaxHP', 'MaxMP', 'ATK', 'DEF', 'MAT', 'MDF', 'AGI', and 'LUK'
 *   - 'HIT', 'EVA', 'CRI', 'CEV', 'MEV', 'MRF', 'CNT', 'HRG', 'MRG', 'TRG'
 *   - 'TGR', 'GRD', 'REC', 'PHA', 'MCR', 'TCR', 'PDR', 'MDR', 'FDR', 'EXR'
 *   - Does not work with custom parameters as those are calculated per actor.
 * - Parameters will be displayed in the order inserted into the notetag.
 *
 * ---
 * 
 * <Shop Picture Name: filename>
 * 
 * - Used for: Skill, Item, Weapon, Armor Notetags
 * - Enables a shop picture for the status window. This image can be seen in
 *   the item scene, shop scene, and skill scene if enabled.
 * - If this notetag is not used, there will be no image.
 * - Replace 'filename' with the filename of the graphic to use from the game
 *   project's img/pictures/ folder. Filenames are case sensitive. Leave out
 *   the filename extension from the notetag.
 * - Use the supporting notetags to determine where the image appears. If not,
 *   they will default to the background, fit to the window dimensions,
 *   centered at the middle of the window.
 * 
 * ---
 * 
 * <Shop Picture Layer: Background>
 * <Shop Picture Layer: Foreground>
 * 
 * - Used for: Skill, Item, Weapon, Armor Notetags
 * - Determines which layer the graphic will be drawn on.
 * - If the background layer is selected, the picture will appear behind the
 *   data text.
 * - If the foreground layer is selected, the picture will appear in front of
 *   the data text.
 * - If this notetag is not used, it will default to the background layer.
 * 
 * ---
 * 
 * <Shop Picture Max Width: x>
 * <Shop Picture Max Height: y>
 * <Shop Picture Max Dimensions: x, y>
 * 
 * - Used for: Skill, Item, Weapon, Armor Notetags
 * - Determines the maximum width and/or height for the image.
 * - This means the image will be automatically scaled proportionally to that
 *   width or height as long as everything else does not break boundaries.
 * - Replace 'x' and 'y' with number values representing the maximum dimensions
 *   the image can be in pixels.
 * - If these notetags are not used, the image will be automatically scaled to
 *   the dimensions of the shop status window.
 * 
 * ---
 * 
 * <Shop Picture Alignment: Left>
 * <Shop Picture Alignment: Center>
 * <Shop Picture Alignment: Right>
 * 
 * - Used for: Skill, Item, Weapon, Armor Notetags
 * - Adjusts the horizontal alignment for the image.
 * - Left, center, right determines how it's aligned horizontally if the
 *   image does not horizontally fit in the width of the window.
 * - If any of these notetags are not used, the image will default to the
 *   'center' alignment.
 * 
 * ---
 * 
 * <Shop Picture Position: Top>
 * <Shop Picture Position: Middle>
 * <Shop Picture Position: Bottom>
 * 
 * - Used for: Skill, Item, Weapon, Armor Notetags
 * - Adjusts the vertical position for the image.
 * - Top, middle, bottom determines how it's positioned vertically if the
 *   image does not vertically fit in the width of the window.
 * - If any of these notetags are not used, the image will default to the
 *   'middle' position.
 * 
 * ---
 * 
 * <Shop Picture Offset X: +x>
 * <Shop Picture Offset X: -x>
 * 
 * <Shop Picture Offset Y: +y>
 * <Shop Picture Offset Y: -y>
 * 
 * <Shop Picture Offset: +x, +y>
 * <Shop Picture Offset: -y, -y>
 * 
 * - Used for: Skill, Item, Weapon, Armor Notetags
 * - Offsets the X and Y positions of the image in the shop status window.
 * - X offsets adjust the horizontal position by x pixels.
 *   - Positive goes right.
 *   - Negative goes left.
 * - Y offsets adjust the horizontal position by y pixels.
 *   - Positive goes down.
 *   - Negative goes up.
 * - Replace 'x' and 'y' with number values representing the pixels to offset
 *   the image by. The '+' and '-' signs are required.
 * - If none of these notetags are used, there will be no offsets.
 * 
 * ---
 * 
 * <Shop Picture Opacity: x>
 * <Shop Picture Opacity: x%>
 * 
 * - Used for: Skill, Item, Weapon, Armor Notetags
 * - Adjusts the opacity of the image used.
 * - When using 'x' and not 'x%', use a number between 0 and 255.
 *   - The closer to 0, the more transparent the image is.
 *   - The closer to 255, the more opaque the image is.
 * - When using 'x%' and not 'x', use a number between 0% and 100%.
 *   - The closer to 0%, the more transparent the image is.
 *   - The closer to 100%, the more opaque the image is.
 * 
 * ---
 *
 * === Shop Menu Notetags ===
 *
 * These notetags adjust how prices and such are managed inside the Shop Menu
 * as well as whether or not some items are visible depending on switch states.
 *
 * ---
 *
 * <Price: x>
 *
 * - Used for: Item, Weapon, Armor Notetags
 * - Adjusts the buying price for this item.
 * - Replace 'x' with a number depicting the desired value for the buy price.
 * - This allows you to bypass the RPG Maker MZ editor's limitation of 999,999.
 *
 * ---
 *
 * <Can Sell>
 * <Cannot Sell>
 *
 * - Used for: Item, Weapon, Armor Notetags
 * - Makes the item either always sellable or cannot be sold.
 * - This bypasses the game's internal hard-coding to prevent items with a
 *   price of 0 from being able to be sold.
 * - This bypasses the game's internal hard-coding to always allow items with
 *   a price value of being able to be sold.
 *
 * ---
 *
 * <Sell Price: x>
 *
 * - Used for: Item, Weapon, Armor Notetags
 * - Changes the sell price to be something different than the default amount.
 * - Replace 'x' with a number depicting the desired value for the sell price.
 *
 * ---
 *
 * <Show Shop Switch: x>
 *
 * <Show Shop All Switches: x,x,x>
 * <Show Shop Any Switches: x,x,x>
 *
 * - Used for: Item, Weapon, Armor Notetags
 * - Determines the visibility of the shop item based on switches.
 * - Replace 'x' with the switch ID to determine the shop item's visibility.
 * - If 'All' notetag variant is used, item will be hidden until all switches
 *   are ON. Then, it would be shown.
 * - If 'Any' notetag variant is used, item will be shown if any of the
 *   switches are ON. Otherwise, it would be hidden.
 *
 * ---
 *
 * <Hide Shop Switch: x>
 *
 * <Hide Shop All Switches: x,x,x>
 * <Hide Shop Any Switches: x,x,x>
 *
 * - Used for: Item, Weapon, Armor Notetags
 * - Determines the visibility of the shop item based on switches.
 * - Replace 'x' with the switch ID to determine the shop item's visibility.
 * - If 'All' notetag variant is used, item will be shown until all switches
 *   are ON. Then, it would be hidden.
 * - If 'Any' notetag variant is used, item will be hidden if any of the
 *   switches are ON. Otherwise, it would be shown.
 *
 * ---
 *
 * <Cannot Sell Switch: x>
 *
 * <Cannot Sell All Switches: x,x,x>
 * <Cannot Sell Any Switches: x,x,x>
 *
 * - Used for: Item, Weapon, Armor Notetags
 * - Determines the sellability of the shop item based on switches.
 * - Replace 'x' with the switch ID to determine the shop item's sellability.
 * - If 'All' notetag variant is used, item cannot be sold until all switches
 *   are ON. Otherwise, it can be sold.
 * - If 'Any' notetag variant is used, item cannot be sold if any of the
 *   switches are ON. Otherwise, it can be sold.
 *
 * ---
 * 
 * <Buy Turn On Switch: x>
 * <Buy Turn On Switches: x, x, x>
 * 
 * - Used for: Item, Weapon, Armor Notetags
 * - When this item, weapon, or armor is bought in the shop scene, turn on the
 *   switch(es) 'x'.
 * - Replace 'x' with a number representing the ID of the switch to turn on.
 *   - Insert multiple 'x' values to turn on multiple switches upon buying.
 * 
 * ---
 * 
 * <Buy Turn Off Switch: x>
 * <Buy Turn Off Switches: x, x, x>
 * 
 * - Used for: Item, Weapon, Armor Notetags
 * - When this item, weapon, or armor is bought in the shop scene, turn off the
 *   switch(es) 'x'.
 * - Replace 'x' with a number representing the ID of the switch to turn off.
 *   - Insert multiple 'x' values to turn off multiple switches upon buying.
 * 
 * ---
 * 
 * <Sell Turn On Switch: x>
 * <Sell Turn On Switches: x, x, x>
 * 
 * - Used for: Item, Weapon, Armor Notetags
 * - When this item, weapon, or armor is sold in the shop scene, turn on the
 *   switch(es) 'x'.
 * - Replace 'x' with a number representing the ID of the switch to turn on.
 *   - Insert multiple 'x' values to turn on multiple switches upon selling.
 * 
 * ---
 * 
 * <Sell Turn Off Switch: x>
 * <Sell Turn Off Switches: x, x, x>
 * 
 * - Used for: Item, Weapon, Armor Notetags
 * - When this item, weapon, or armor is sold in the shop scene, turn off the
 *   switch(es) 'x'.
 * - Replace 'x' with a number representing the ID of the switch to turn off.
 *   - Insert multiple 'x' values to turn off multiple switches upon selling.
 * 
 * ---
 *
 * === JavaScript Notetags: Shop Menu ===
 *
 * The following are notetags made for users with JavaScript knowledge. These
 * notetags are primarily aimed at Buy and Sell prices.
 *
 * ---
 *
 * <JS Buy Price>
 *  code
 *  code
 *  price = code;
 * </JS Buy Price>
 *
 * - Used for: Item, Weapon, Armor Notetags
 * - Replace 'code' to determine the buying 'price' of the item.
 * - Insert the final buy price into the 'price' variable.
 * - The 'item' variable refers to the item being bought.
 *
 * ---
 *
 * <JS Sell Price>
 *  code
 *  code
 *  price = code;
 * </JS Sell Price>
 *
 * - Used for: Item, Weapon, Armor Notetags
 * - Replace 'code' to determine the selling 'price' of the item.
 * - Insert the final sell price into the 'price' variable.
 * - The 'item' variable refers to the item being sold.
 *
 * ---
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
 * === Actor Plugin Commands ===
 * 
 * ---
 *
 * Actor: Change Equip Slots
 * - Forcefully change the actor(s) equip slots.
 * - These will persist through class changes.
 *
 *   Actor ID(s):
 *   - Select which Actor ID(s) to affect.
 *
 *   Equip Slots:
 *   - Insert the equip slots you want the actor(s) to have.
 *   - These entries are case-sensitive.
 *
 * ---
 *
 * Actor: Reset Equip Slots
 * - Reset any forced equip slots for the actor(s).
 * - Equip slots will then be based on class.
 *
 *   Actor ID(s):
 *   - Select which Actor ID(s) to affect.
 *
 * ---
 * 
 * === Purify Plugin Commands ===
 * 
 * ---
 * 
 * Purify: Target Actor(s)
 * - Purifies target actor(s) of any cursed weapons or armors.
 * - Cannot be used in battle.
 * 
 *   Actor ID(s):
 *   - Select which Actor ID(s) to affect.
 * 
 * ---
 * 
 * Purify: Whole Party
 * - Purifies whole party of any cursed weapons or armors.
 * - Cannot be used in battle.
 * 
 * ---
 * 
 * === Shop Plugin Commands ===
 * 
 * ---
 *
 * Shop: Advanced
 * - Make it easier to put together inventories for a shop.
 * - WARNING: Does not allow for event-specific prices.
 *
 *   Step 1: Item ID's
 *   - Select which Item ID ranges to add.
 *
 *   Step 2: Weapon ID's
 *   - Select which Weapon ID ranges to add.
 *
 *   Step 3: Armor ID's
 *   - Select which Armor ID ranges to add.
 *
 *   Step 4: Purchase Only?
 *   - Make the shop purchase-only?
 * 
 *   Optional:
 * 
 *     Blacklist
 *     - A list of categories to blacklist from the shop.
 *     - Not used if empty. Mark categories with <Category: x>
 * 
 *     Whitelist
 *     - A list of categories to whitelist for the shop.
 *     - Not used if empty. Mark categories with <Category: x>
 *
 * This Plugin Command primarily functions as an alternative to the editor's
 * "Shop Processing" event command as that one requires you to add items one at
 * a time, making it extremely tedious to add large amounts of items. This
 * Plugin Command will mitigate that by allowing ID ranges to determine which
 * items to make available.
 *
 * ---
 *
 * ============================================================================
 * Plugin Parameters: Item Menu Settings
 * ============================================================================
 *
 * The Item Menu Settings allow you to adjust specifics on how key objects and
 * windows in the Item Menu Scene operate.
 *
 * ---
 *
 * General Window
 *
 *   Use Updated Layout:
 *   - Use the Updated Item Menu Layout provided by this plugin?
 *   - This will automatically enable the Status Window.
 *   - This will override the Core Engine windows settings.
 *
 *   Layout Style:
 *   - If using an updated layout, how do you want to style the menu scene?
 *     - Upper Help, Left Input
 *     - Upper Help, Right Input
 *     - Lower Help, Left Input
 *     - Lower Help, Right Input
 *
 * ---
 *
 * List Window
 * 
 *   Columns:
 *   - Number of maximum columns.
 *   - If you are using the VisuStella MZ Core Engine and the "Modern Controls"
 *     Plugin Parameter, please read through that section in case you have any
 *     questions about how to switch between categories when using multiple
 *     columns of items at a time.
 *
 * ---
 *
 * Item Quantity
 *
 *   Item Max:
 *   Weapon Max:
 *   Armor Max:
 *   - The default maximum quantity for items, weapons, and/or armors.
 * 
 *   Quantity Format:
 *   - How to display an item's quantity.
 *   - %1 - Item Quantity
 *
 *   Font Size:
 *   - Default font size for item quantity.
 *
 * ---
 *
 * Shop Status Window
 * 
 *   Show in Item Menu?:
 *   - Show the Shop Status Window in the Item Menu?
 *   - This is enabled if the Updated Layout is on.
 *
 *   Adjust List Window?:
 *   - Automatically adjust the Item List Window in the Item Menu if using the
 *     Shop Status Window?
 * 
 *   Background Type:
 *   - Select background type for this window.
 *     - 0 - Window
 *     - 1 - Dim
 *     - 2 - Transparent
 *
 *   JS: X, Y, W, H:
 *   - Code used to determine the dimensions for this Status Window in the
 *     Item Menu.
 *
 * ---
 *
 * Button Assist Window
 *
 *   Switch Category:
 *   - Button assist text used for switching categories.
 *   - For VisuStella MZ's Core Engine's Button Assist Window.
 *
 * ---
 *
 * ============================================================================
 * Plugin Parameters: Item Categories
 * ============================================================================
 *
 * Item Categories appear both in the Item Menu Scene and Shop Menu Scene (but
 * only under the Sell command). These Plugin Parameters give you the ability
 * to add in the specific categories you want displayed, remove the ones you
 * don't, and associate them with icons.
 *
 * ---
 *
 * List
 *
 *   Category List
 *   - A list of the item categories displayed in the Item/Shop menus.
 * 
 *     Type:
 *     - A list of the item categories displayed in the Item/Shop menus.
 *     - Replace x with ID numbers or text.
 *     - AllItems, RegularItems, KeyItems
 *     - HiddenItemA, HiddenItemB
 *     - Consumable, Nonconsumable
 *     - AlwaysUsable, BattleUsable, FieldUsable, NeverUsable
 *     - AllWeapons, WType:x
 *     - AllArmors, AType:x, EType:x
 *     - Category:x
 * 
 *     Icon:
 *     - Icon used for this category.
 *     - Use 0 for no icon.
 * 
 *     Visibility Switch:
 *     - This Switch must be turned ON in order for the category to show.
 *     - Use 0 for no Switch requirement.
 * 
 *     Sort By:
 *     - Sort this category (in Scene_Item and Scene_Shop only) this way.
 *
 *   Style:
 *   - How do you wish to draw categorie entries in the Category Window?
 *   - Text Only: Display only the text.
 *   - Icon Only: Display only the icon.
 *   - Icon + Text: Display the icon first, then the text.
 *   - Auto: Determine which is better to use based on the size of the cell.
 *
 *   Text Alignment
 *   - Decide how you want the text to be aligned.
 *
 * ---
 *
 * Vocabulary
 *
 *   Hidden Item A
 *   Hidden Item B
 *   Consumable
 *   Nonconsumable
 *   Always Usable
 *   Battle Usable
 *   Field Usable
 *   Never Usable
 *   - How these categories are named in the Item Menu.
 *
 * ---
 *
 * ============================================================================
 * Plugin Parameters: NEW! Labels
 * ============================================================================
 *
 * Whenever the player receives a new item(s), a NEW! Label can be placed on
 * top of the item's icon when browsing a menu displaying the item(s). This is
 * a quality of life addition from more modern RPG's to help players figure out
 * what they've recently received. The following are Plugin Parameters made to
 * adjust how the NEW! Labels are handled in-game.
 *
 * ---
 *
 * NEW! Labels
 * 
 *   Use NEW! Labels?:
 *   - Use the NEW! Labels or not?
 * 
 *   Icon:
 *   - The icon index used to represent the NEW! text.
 *   - Use 0 to not draw any icons.
 * 
 *   Text:
 *   - The text written on the NEW! Label.
 * 
 *     Font Color:
 *     - Use #rrggbb for custom colors or regular numbers for text colors from
 *       the Window Skin.
 * 
 *     Font Size:
 *     - The font size used for the NEW! text.
 * 
 *   Fade Limit:
 *   - What's the upper opaque limit before reversing?
 * 
 *   Fade Speed:
 *   - What's the fade speed of the NEW! Label?
 * 
 *   Offset X:
 *   - How much to offset the NEW! Label's X position by.
 * 
 *   Offset Y:
 *   - How much to offset the NEW! Label's Y position by.
 *
 * ---
 *
 * ============================================================================
 * Plugin Parameters: Equip Menu Settings
 * ============================================================================
 *
 * These Plugin Parameters adjust the Equipment Menu Scene, ranging from using
 * a more updated and modern layout, changing the styles of other windows, and
 * other key visual aspects of the Equip Menu Scene. Other settings here allow
 * you to adjust how equipment operate under certain rulings, too.
 *
 * ---
 *
 * General
 * 
 *   Use Updated Layout:
 *   - Use the Updated Equip Layout provided by this plugin?
 *   - This will override the Core Engine windows settings.
 * 
 *     Param Font Size:
 *     - The font size used for parameter values.
 * 
 *     Show Menu Portraits?:
 *     - If Main Menu Core is installed, display the Menu Portraits instead of
 *       the actor's face in the status window?
 * 
 *     JS: Portrait Upper:
 *     - If Menu Portraits are available, this is code used to draw the upper
 *       data like this in the Status Window.
 * 
 *     JS: Face Upper:
 *     - If faces used used, this is code used to draw the upper data like this
 *       in the Status Window.
 * 
 *     JS: Parameter Lower:
 *     - Code to determine how parameters are drawn in the Status Window.
 *
 *   Layout Style:
 *   - If using an updated layout, how do you want to style the menu scene?
 *     - Upper Help, Left Input
 *     - Upper Help, Right Input
 *     - Lower Help, Left Input
 *     - Lower Help, Right Input
 * 
 *   Status Window Width:
 *   - The usual width of the status window if using the non-Updated Equip
 *     Menu Layout.
 * 
 *   Show Back Rectangles?:
 *   - Show back rectangles of darker colors to display information better?
 * 
 *     Back Rectangle Color:
 *     - Use #rrggbb for custom colors or regular numbers for text colors
 *       from the Window Skin.
 * 
 *   Cursed Equip Popup:
 *   - Text popup appears when an actor equips a cursed weapon/armor.
 *   - Text codes allowed.
 *   - Requires VisuMZ_0_CoreEngine!
 *   - Empty to not use.
 *   -  %1 - Actor, %2 - Equip, %3 - Icon.
 *
 * ---
 *
 * Command Window
 * 
 *   Style:
 *   - How do you wish to draw commands in the Command Window?
 *   - Text Only: Display only the text.
 *   - Icon Only: Display only the icon.
 *   - Icon + Text: Display the icon first, then the text.
 *   - Auto: Determine which is better to use based on the size of the cell.
 * 
 *   Text Align:
 *   - Text alignment for the Command Window.
 * 
 *   Equip Icon:
 *   - The icon used for the Equip command.
 * 
 *     Help Description:
 *     - Help description used when this command is selected.
 *     - Text codes allowed.
 * 
 *   Add Optimize Command?:
 *   - Add the "Optimize" command to the Command Window?
 * 
 *     Help Description:
 *     - Help description used when this command is selected.
 *     - Text codes allowed.
 * 
 *     Optimize Icon:
 *     - The icon used for the Optimize command.
 * 
 *   Add Clear Command?:
 *   - Add the "Clear" command to the Command Window?
 * 
 *     Help Description:
 *     - Help description used when this command is selected.
 *     - Text codes allowed.
 * 
 *     Clear Icon:
 *     - The icon used for the Clear command.
 *
 * ---
 *
 * Remove Equip
 * 
 *   Icon:
 *   - Icon used for equipment removal.
 * 
 *   Text:
 *   - Text used for equipment removal.
 * 
 *   Use SHIFT Shortcut?:
 *   - Add the "Shift" button as a shortcut key to removing items?
 *
 * ---
 *
 * Rulings
 * 
 *   Equip-Adjust HP/MP:
 *   - Adjust HP/MP differences after changing equips with MaxHP/MaxMP values.
 * 
 *   Non-Removable Types:
 *   - Insert ID's of the Equipment Types that must always have an item
 *     equipped and cannot be empty.
 * 
 *   Non-Optimized Types:
 *   - Insert ID's of the Equipment Types that will be ignored when equipment
 *     is being optimized.
 *
 * ---
 *
 * Button Assist Window
 *
 *   SHIFT: Remove:
 *   - Button assist text used for the SHIFT Remove Shortcut.
 *   - For VisuStella MZ's Core Engine's Button Assist Window.
 *
 * ---
 *
 * ============================================================================
 * Plugin Parameters: Shop Menu Settings
 * ============================================================================
 *
 * These Plugin Parameters allow you a number of options to adjust the Shop
 * Menu Scene. These options range from enabling an updated and modern layout,
 * adjust how various key visual aspects appear, and determine how prices can
 * be affected when it comes to selling them or buying them (for coders).
 *
 * ---
 *
 * General
 * 
 *   Use Updated Layout:
 *   - Use the Updated Shop Layout provided by this plugin?
 *   - This will override the Core Engine windows settings.
 *
 *   Layout Style:
 *   - If using an updated layout, how do you want to style the menu scene?
 *     - Upper Help, Left Input
 *     - Upper Help, Right Input
 *     - Lower Help, Left Input
 *     - Lower Help, Right Input
 *
 * ---
 * 
 * Switches:
 * 
 *   Switch: Buy:
 *   - Buying items in the Shop Scene turns this Switch to ON.
 *   - Switch reverts to OFF whenever the Shop Scene opens.
 * 
 *   Switch: Sell
 *   - Selling items in the Shop Scene turns this Switch to ON.
 *   - Switch reverts to OFF whenever the Shop Scene opens.
 * 
 * ---
 *
 * Command Window
 * 
 *   Hide Unavailable?:
 *   - Hide all unavailable commands like when a shop is set to Purchase Only?
 * 
 *   Style:
 *   - How do you wish to draw commands in the Command Window?
 *   - Text Only: Display only the text.
 *   - Icon Only: Display only the icon.
 *   - Icon + Text: Display the icon first, then the text.
 *   - Auto: Determine which is better to use based on the size of the cell.
 * 
 *   Text Align:
 *   - Text alignment for the Command Window.
 * 
 *   Buy Icon:
 *   - The icon used for the Buy command.
 * 
 *   Sell Icon:
 *   - The icon used for the Sell command.
 * 
 *   Cancel Icon:
 *   - The icon used for the Cancel command.
 * 
 *   Rename "Cancel":
 *   - Rename Cancel to something more logical for the Shop Menu Scene.
 *
 * ---
 *
 * Prices
 * 
 *   Sell Price Rate:
 *   - The default sell price rate.
 * 
 *   JS: Buy Price:
 *   - Modificatons made to the buy price before finalizing it.
 * 
 *   JS: Sell Price:
 *   - Modificatons made to the sell price before finalizing it.
 *
 * ---
 *
 * Button Assist Window
 *
 *   Small Increment:
 *   Large Increment:
 *   - Text used for changing amount bought/sold.
 *   - For VisuStella MZ's Core Engine's Button Assist Window.
 *
 * ---
 *
 * ============================================================================
 * Plugin Parameters: Shop Status Window
 * ============================================================================
 *
 * These Plugin Parameters focuses on the Shop Status Window and determines how
 * its data is displayed.
 *
 * ---
 *
 * General
 * 
 *   Window Width:
 *   - The usual width of the status window.
 * 
 *   Parameter Font Size:
 *   - Font size used for parameter changes.
 * 
 *   Translucent Opacity:
 *   - Opacity setting used for translucent window objects.
 * 
 *   Show Back Rectangles?:
 *   - Show back rectangles of darker colors to display information better?
 * 
 *     Back Rectangle Color:
 *     - Use #rrggbb for custom colors or regular numbers for text colors
 *       from the Window Skin.
 *
 * ---
 *
 * Equipment Data
 * 
 *   Data Style:
 *   - How do you wish to display equipment data?
 *     - Compare - Compares selected equip to equipped gear
 *       - Lists all main party actors
 *       - Displays the parameter differences when equipped
 *       - Calculates custom JS values
 *     - Classic - Shows basic parameters of selected equip
 *       - Involves no actors, only shows the item's stats
 *       - Shows weapon or armor specific parameters
 *       - Does not show custom JS values as those are calculated per actor
 *       - Does not show custom parameters as those are calculated per actor
 *       - Use <Status Info> and <Custom Status Info> notetags to overwrite or
 *         add custom data to classic equip data
 *     - Double - Shows basic parameters in double columns
 *       - Involves no actors, only shows the item's stats
 *       - Shows weapon or armor specific parameters
 *       - Does not show custom JS values as those are calculated per actor
 *       - Does not show custom parameters as those are calculated per actor
 *       - Use <Status Info> and <Custom Status Info> notetags to overwrite or
 *         add custom data to classic equip data
 * 
 *     Compare Style:
 * 
 *       Already Equipped:
 *       - Marker used to show an actor cannot equip an item.
 * 
 *       Can't Equip:
 *       - Marker used to show an actor cannot equip an item.
 * 
 *       No Changes:
 *       - Marker used to show no changes have occurred.
 * 
 *       JS: Draw Equip Data:
 *       - Code used to draw the equipment data for the Shop Status Window.
 * 
 *     Classic Style:
 * 
 *       Added Weapon Params:
 *       Added Armor Params:
 *       - Display these parameters when a weapon/armor is selected.
 *       - Requires VisuMZ_0_CoreEngine!
 * 
 *       JS: Draw Equip Data:
 *       - Code used to draw the equipment data for the Shop Status Window.
 * 
 *     Double Style:
 * 
 *       Added Weapon Params:
 *       Added Armor Params:
 *       - Display these parameters when a weapon/armor is selected.
 *       - Requires VisuMZ_0_CoreEngine!
 * 
 *       JS: Draw Equip Data:
 *       - Code used to draw the equipment data for the Shop Status Window.
 * 
 *   Delay MS:
 *   - How many milliseconds (MS) to delay the preview update?
 *   - This is to prevent lag spikes for equips only.
 *
 * ---
 *
 * Item Data
 * 
 *   Max State/Buff Icons:
 *   - Maximum number of icons that can be displayed for Add/Remove
 *     States/Buffs.
 * 
 *   Multiplier Standard:
 *   - Constant standard to filter out random values when calculating the
 *     damage multiplier.
 * 
 *   JS: Draw Item Data:
 *   - Code used to draw the item data for the Shop Status Window.
 *
 * ---
 *
 * Vocabulary
 * 
 *   Consumable:
 *   Occasions:
 *   Scope:
 *   Speed:
 *   Success Rate:
 *   Repeats:
 *   Hit Type:
 *   Element:
 *   Damage Type:
 *   Effects:
 *   - Vocabulary used for these data entries.
 *   - Some of these have Plugin Parameters have sub-entries.
 * 
 *   NOTE: Regarding Damage Labels
 * 
 *   If Visu_1_BattleCore is installed, priority goes to its Damage Style
 *   settings. The label displayed is based on the damage style settings in
 *   place for that specific skill or item.
 * 
 *   Go to Battle Core > Plugin Parameters > Damage Settings > Style List >
 *   pick the damage style you want to edit > Damage Label and change the
 *   text settings you'd like there.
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
 * Version 1.59: October 16, 2025
 * * Bug Fixes!
 * ** Fixed a bug where a changed parameter in the equipment menu would
 *    accidentally highlight the next parameter's name. Fix made by Irina.
 * 
 * Version 1.58: February 20, 2025
 * * Bug Fixes!
 * ** Optimize no longer allows player to bypass the following notetags:
 *    <Equip Copy Limit: x>, <Equip Weapon Type Limit: x>, and
 *    <Equip Armor Type Limit: x>. Fix made by Arisu.
 * * Compatibility Update!
 * ** Updated for RPG Maker MZ Core Scripts 1.9.0!
 * *** Better compatibility with different icon sizes.
 * 
 * Version 1.57: January 16, 2025
 * * Bug Fixes!
 * ** Fixed an issue where certain icons were not aligning properly at
 *    different line height settings. Fix made by Olivia.
 * * Documentation Update!
 * ** Help file updated for new features.
 * ** Added extra clarity for <Status Info> notetag:
 * *** For clarity regarding "Damage Multiplier" and "HP Recovery"/"HP Damage":
 * **** "Damage Multiplier" refers to the amount determined by damage formulas.
 * **** "HP Recovery"/"HP Damage" refers to the "Recover HP" database effect.
 * **** Likewise, the same will apply to "MP Recovery"/"MP Damage" if the
 *      damage formula type is to deal MP recovery/damage instead.
 * * New Features!
 * ** New Notetags added by Arisu:
 * *** <Status Style: type>
 * **** Changes up the way the shop status window displays data for this
 *      database object in particular.
 * *** <Custom Status Parameters: name, name, name>
 * **** Customize which parameters are displayed for this equipment object's
 *      shop status window.
 * * Optimization Update!
 * ** Plugin should run more optimized.
 * 
 * Version 1.56: December 19, 2024
 * * Bug Fixes!
 * ** Fixed a bug where newly added equipment would cause crashes upon
 *    interaction. Fix made by Irina.
 * 
 * Version 1.55: November 14, 2024
 * * Bug Fixes!
 * ** Fixed a bug where you can no longer attempt to equip an actor with zero
 *    equip slots and causing a crash. Fix made by Arisu.
 * * Documentation Update!
 * ** Help file updated for new features.
 * ** Updated <Status Info>
 * *** Used for: Skill, Item, Weapon, Armor Notetags
 * **** Replace 'key' with one of the following for weapons and armors:
 * ***** 'MaxHP', 'MaxMP', 'ATK', 'DEF', 'MAT', 'MDF', 'AGI', or 'LUK'
 * ***** For those with VisuMZ_0_CoreEngine:
 * ****** 'HIT', 'EVA', 'CRI', 'CEV', 'MEV', 'MRF', 'CNT', 'HRG', 'MRG', 'TRG'
 * ****** 'TGR', 'GRD', 'REC', 'PHA', 'MCR', 'TCR', 'PDR', 'MDR', 'FDR', 'EXR'
 * **** Only relevant if the Draw Style for equipment is "classic" or "double".
 * ** Updated <Custom Status Info> notetag:
 * *** Used for: Skill, Item, Weapon, Armor Notetags
 * **** When used with weapon or armor database objects, this information is
 *      only relevant if the Draw Style for equipment is "classic" or "double".
 * * New Feature!
 * ** New Plugin Parameters: 
 * *** Parameters > Shop Status Window > Data Style:
 * **** How do you wish to display equipment data?
 * ***** Compare - Compares selected equip to equipped gear
 * ****** Lists all main party actors
 * ****** Displays the parameter differences when equipped
 * ****** Calculates custom JS values
 * ***** Classic - Shows basic parameters of selected equip
 * ***** Double - Shows basic parameters in double columns
 * ****** Involves no actors, only shows the item's stats
 * ****** Shows weapon or armor specific parameters
 * ****** Does not show custom JS values as those are calculated per actor
 * ****** Does not show custom parameters as those are calculated per actor
 * ****** Use <Status Info> and <Custom Status Info> notetags to overwrite or
 *        add custom data to classic equip data
 * **** Data Style > Classic Style:
 * **** Data Style > Double Style:
 * ***** Added Weapon Params
 * ***** Added Armor Params
 * ****** Display these parameters when a weapon/armor is selected.
 * ****** Requires VisuMZ_0_CoreEngine!
 * 
 * Version 1.54: October 17, 2024
 * * Feature Update!
 * ** If "Modern Controls" is selected while "Remove Equip" and "Optimize" are
 *    gone from the Equip Menu, right click will exit the menu. Feature added
 *    by Arisu.
 * 
 * Version 1.53: July 18, 2024
 * * Documentation Update!
 * ** Help file updated for new features.
 * ** Added warning to <JS Parameters>:
 * *** If you are trying to calculate a value based off a full parameter value,
 *     such as "ATK = user.atk * 0.10", it's going to break and will cause an
 *     infinite loop. Use base parameter values instead.
 * * New Features!
 * ** New notetags added by Irina:
 * *** <ID Sort Priority: x>
 * **** Used for Scene_Item, Scene_Equip, Scene_Battle, and Scene_Shop's sell
 *      option (only when selling).
 * **** Changes sorting priority by ID for item, weapon, or armor to 'x'. 
 * **** Default priority level is '50'.
 * **** Items, weapons, and armors with higher priority values will be sorted
 *      higher up on the list while lower values will be lower on the list.
 * 
 * Version 1.52: May 16, 2024
 * * Documentation Update!
 * ** Help file updated for new features.
 * * New Features!
 * ** New Plugin Parameter added by Irina:
 * *** Parameters > Item Categories > Category List > Category > Sorted By:
 * **** You can now sort specific item categories by ID or Name.
 * **** Only usable within Scene_Item and Scene_Shop.
 * * Optimization Update!
 * ** Plugin should run more optimized.
 * 
 * Version 1.51: December 14, 2023
 * * Bug Fixes!
 * ** Fixed a bug where if an item is unequipped, it may cause a crash. Fix
 *    made by Arisu.
 * ** Fixed a bug where <Proxy: id> did not properly give the proxy item. Fix
 *    made by Arisu.
 * 
 * Version 1.50: November 16, 2023
 * * Bug Fixes!
 * ** <JS Buy Price> and <JS Sell Price> was not working properly. Fix made
 *    by Irina.
 * * Documentation Update!
 * ** Help file updated for new features.
 * * Optimization Update!
 * ** Plugin should run more optimized.
 * * New Features!
 * ** New Notetags added by Arisu:
 * *** <Cursed>
 * **** If this weapon or armor is equipped, it cannot manually be removed by
 *      the player until it is purified.
 * **** To remove it, it must be done by event commands, script calls, or
 *     through the Purify-related Plugin Commands provided by this plugin.
 * **** Once purified, the weapon or armor will become unequipped unless it has
 *     a purify transformation.
 * **** If the newly transformed weapon/armor is equippable, it will remain in
 *     the actor's equipment slots.
 * **** If you are using VisuMZ_2_WeaponSwapSystem, weapons cannot become
 *      cursed in order to allow free weapon swapping. Weaponry will not be
 *      cursed if VisuMZ_2_WeaponSwapSystem is installed.
 * *** <Purify Transform: id>
 * *** <Purify Transform: name>
 * **** If this notetag is present on a <Cursed> weapon or armor, then upon the
 *      actor receiving purification, the weapon or armor will transform into a
 *      different item.
 * ** New Plugin Commands added by Arisu:
 * *** Purify: Target Actor(s)
 * **** Purifies target actor(s) of any cursed weapons or armors.
 * *** Purify: Whole Party
 * **** Purifies whole party of any cursed weapons or armors.
 * ** Added "Cursed Equip Popup" to Equip Scene Plugin Parameters.
 * *** Text popup appears when an actor equips a cursed weapon/armor.
 * ** Added "Ally or Enemy" or "Enemy or Ally" scopes to Shop Status Window
 *    Plugin Parameters.
 * *** If unused, will default to "1 Ally" or "1 Enemy" like usual.
 *     Added by Irina.
 * 
 * Version 1.49: October 12, 2023
 * * Bug Fixes!
 * ** Fixed a problem where for weapon types, all weapon types are listed in
 *    the equip menu even when the actor cannot equip them (though they would
 *    be disabled). Fix made by Olivia.
 * * Documentation Update!
 * ** Help file updated for new features.
 * * New Features!
 * ** New notetags added by Olivia and sponsored by AndyL:
 * *** <Added EType: x>
 * *** <Added ETypes: x, x, x>
 * **** This is for armors only and does NOT work with weapons!
 * **** Allows a piece of armor to belong to multiple ETypes. This means a
 *      glove can be equipped as "Armgear" or as an "Accessory" if you so
 *      choose.
 * 
 * Version 1.48: September 14, 2023
 * * Bug Fixes!
 * ** Fixed a problem where the help window position of the non-updated layout
 *    would appear in the wrong position. Fix made by Irina.
 * * Optimization Update!
 * ** Plugin should run more optimized when weapons and armors exceed 2000
 *    in database quantity.
 * 
 * Version 1.47: July 13, 2023
 * * Bug Fixes!
 * ** Fixed a bug that would cause the shop status window to display incorrect
 *    removed buffs and debuffs. Fix made by Olivia.
 * * Compatibility Update!
 * ** Added compatibility functionality for future plugins.
 * * Documentation Update!
 * ** Help file updated for new features.
 * * Feature Updates!
 * ** Changes made to dynamic shop listings in order to update upon listing
 *    changes rather than having to enter and exit the shop again. Update made
 *    by Arisu.
 * * New Features!
 * ** New notetag effects added by Arisu and sponsored by AndyL:
 * *** <Conserve: x%>
 * **** Gives the item a percent chance when used to not consume the item.
 * *** <Buy Turn On Switches: x, x, x>
 * *** <Buy Turn Off Switches: x, x, x>
 * *** <Sell Turn On Switches: x, x, x>
 * *** <Sell Turn Off Switches: x, x, x>
 * **** When buying/selling an item, weapon, or armor with these notetags,
 *      turn on/off switch(es) 'x'.
 * *** New Plugin Parameters added by Arisu:
 * **** Params > Settings > Shop Status Window > Equipment Data > Delay MS:
 * ***** How many milliseconds (MS) to delay the preview update?
 * ***** This is to prevent lag spikes for equips only.
 * 
 * Version 1.46: June 15, 2023
 * * Bug Fixes!
 * ** Fixed a problem where the help and input modes are not adequately
 *    adjusted when not used with the updated layout or without the Options
 *    Core custom UI placement. Fix made by Arisu.
 * 
 * Version 1.45: May 18, 2023
 * * Bug Fixes!
 * ** Fixed a bug that would cause equip slots to not be recognized properly if
 *    the equip slot name ends in a space.
 * 
 * Version 1.44: April 13, 2023
 * * Documentation Update!
 * ** Help file updated for new features.
 * * New Features!
 * ** New notetag effects added by Arisu and sponsored by Anon:
 * *** <Equip For Class Only: x>
 * *** <Equip For Classes Only: x, x, x>
 * *** <Equip For Class Only: name>
 * *** <Equip For Classes Only: name, name, name>
 * **** The piece of equipment can only be worn by the listed classes.
 * *** <Equip Requirements> notetag added.
 * **** Define multiple requirements that the actor needs to meet in order for
 *      this equip item to be equippable.
 * **** See help file for more information on the types of requirements that
 *      can be added.
 * 
 * Version 1.43: March 16, 2023
 * * Bug Fixes!
 * ** Artifact armors should now update and refresh the party members' cache
 *    upon acquisition. Fix made by Olivia.
 * 
 * Version 1.42: February 16, 2023
 * * Bug Fixes!
 * ** Proxy items should no longer cause infinite loops if they're made to
 *    reference other proxy items in a circular fashion. Instead, they just
 *    give the exact first found proxy instead of cycling through others.
 *    Fix made by Arisu.
 * 
 * Version 1.41: December 15, 2022
 * * Compatibility Update!
 * ** Added compatibility functionality for future plugins.
 * * Documentation Update!
 * ** Help file updated for new features.
 * * New Features!
 * ** New Plugin Parameters added by Arisu and sponsored by Anon:
 * *** Equip Scene > Equip Command > Help Description
 * *** Equip Scene > Optimize Command > Help Description
 * *** Equip Scene > Clear Command > Help Description
 * **** Help description used when these commands are selected.
 * 
 * Version 1.40: October 20, 2022
 * * Feature Update!
 * ** For the shop status window, when comparing equipment of a type where
 *    there are multiple equipment slots (such as accessories), the plugin will
 *    now check for an empty equipment slot first and then make calculations
 *    there. Otherwise, it will use the first available equipment slot of that
 *    type regardless of the equipped item. Update made by Arisu.
 * * Optimization Update!
 * ** Plugin should run more optimized.
 * 
 * Version 1.39: September 29, 2022:
 * * Feature Update!
 * ** Changed the default code for the equip scene's status window display to
 *    prevent the face graphic and basic actor stats from going above the
 *    window boundaries if there are too many parameters displayed in the
 *    status window at a time.
 * ** If you already have this plugin installed the changes will not be
 *    reflected unless you do the following:
 * **** BACKUP your game project.
 * **** REMOVE this plugin from the Plugin Manager list.
 * **** REINSTALL this plugin into the Plugin Manager list.
 * **** SAVE the game project.
 * 
 * Version 1.38: March 3, 2022
 * * Documentation Update!
 * ** Help file updated for new features.
 * * New Features!
 * ** New mechanics and notetags added by Olivia and sponsored by Anon:
 * *** <Party Artifact>
 * *** <Troop Artifact>
 * *** <Stackable Party Artifact>
 * *** <Stackable Troop Artifact>
 * **** Armors only! This armor cannot be equipped at all. However, by simply
 *      being in the party's inventory, its parameter bonuses and traits will
 *      be applied globally throughout the whole party or troop (depending on
 *      the notetag). Add both notetags to affect both groups.
 * **** The normal versions of the notetag is only applied once regardless of
 *      the number of copies are found in the party's inventory.
 * **** The stackable versions of the notetag will have the bonuses and traits
 *      stacked multiple times relative to the number of copies found in the
 *      party's inventory.
 * **** This item will NOT be added during the setup phase for Battle Tests.
 * ***** If you want to add the item, do it manually.
 * 
 * Version 1.37: December 23, 2021
 * * Compatibility Update
 * ** Created foundation for proxy items to be used in any applicable system
 *    and extension plugins. Update made by Arisu.
 * 
 * Version 1.36: December 2, 2021
 * * Feature Update!
 * ** For those using custom parameters from the Core Engine and do not have
 *    the parameters all-capitalized, the plugin will automatically do it for
 *    you to prevent errors. Update made by Olivia.
 * 
 * Version 1.35: November 18, 2021
 * * Compatibility Update!
 * ** If this plugin's updated scene is disabled, the Help Window locations for
 *    the Item, Equip, and Shop Scenes should now be at their designated
 *    locations as calculated by the VisuMZ Core Engine instead of the RMMZ
 *    default location. Update made by Irina.
 * 
 * Version 1.34: October 28, 2021
 * * Feature Update
 * ** Added fail safe checks for projects that are using old data for starting
 *    equipment that no longer exist, thus preventing the game from opening.
 *    Update made by Arisu.
 * 
 * Version 1.33: August 6, 2021
 * * Documentation Update!
 * ** Removed "Weapon" and "Armor" from "Used For" for <Status Info>. This was
 *    an unintended piece of documentation.
 * 
 * Version 1.32: July 23, 2021
 * * Bug Fixes!
 * ** Fixed a bug that would cause armor duplication when changing to classes
 *    with unaligned equipment slot types. Fix made by Arisu.
 * 
 * Version 1.31: July 9, 2021
 * * Feature Update!
 * ** Added a failsafe for price manipulation JavaScript to never have prices
 *    drop below 0 if possible. Update made by Arisu.
 * 
 * Version 1.30: July 2, 2021
 * * Documentation Update!
 * ** Added an extra note to the help file for the following:
 *    Plugin Parameters > Item Menu Settings > List Window > Columns
 * *** If you are using the VisuStella MZ Core Engine and the "Modern Controls"
 *     Plugin Parameter, please read through that section in case you have any
 *     questions about how to switch between categories when using multiple
 *     columns of items at a time.
 *    
 * 
 * Version 1.29: June 25, 2021
 * * Compatibility Update
 * ** Compatibility update with RPG Maker MZ 1.3.0+.
 * * Feature Update!
 * ** Phantom data when changing equipment types in the database should no
 *    longer affect actors with cached equip ID's. Update made by Arisu.
 * 
 * Version 1.28: June 4, 2021
 * * Optimization Update!
 * ** Plugin should run more optimized.
 * 
 * Version 1.27: May 21, 2021
 * * Bug Fixes!
 * ** Using the mouse right click in the Equip Scene while inside of the item
 *    to slot window will no longer exit the Equip Scene. Fix made by Yanfly.
 * 
 * Version 1.26: April 30, 2021
 * * Documentation Update!
 * ** Help file updated for new features.
 * ** "VisuStella MZ Compatibility" added VisuMZ_1_BattleCore section regarding
 *    Damage Multiplier and Healing Multiplier vocabulary settings to reduce
 *    commonly asked questions.
 * * New Features!
 * ** New notetags added by Irina and sponsored by Archeia:
 * *** <Shop Picture Name: filename>
 * *** <Shop Picture Layer: x>
 * *** <Shop Picture Max Width: x>
 * *** <Shop Picture Max Height: y>
 * *** <Shop Picture Max Dimensions: x, y>
 * *** <Shop Picture Alignment: x>
 * *** <Shop Picture Position: y>
 * *** <Shop Picture Offset X: +x>
 * *** <Shop Picture Offset X: -x>
 * *** <Shop Picture Offset Y: +y>
 * *** <Shop Picture Offset Y: -y>
 * *** <Shop Picture Offset: +x, +y>
 * *** <Shop Picture Offset: -x, -y>
 * *** <Shop Picture Opacity: x>
 * *** <Shop Picture Opacity: x%>
 * **** Add images from the game project's img/pictures/ folder to display in
 *      the Shop Status Window.
 * 
 * Version 1.25: April 23, 2021
 * * Documentation Update!
 * ** Added clarity to the <param: +x> and <param: -x> notetags:
 * *** These notetags do NOT work with X Parameters, S Parameters, or any
 *     custom parameters. These notetags ONLY work with the base parameters.
 * 
 * Version 1.24: April 16, 2021
 * * Bug Fixes!
 * ** Changing an actor's equipment slots to past their original amount will no
 *    longer yield errors with duplicate slot types. Fix made by Arisu.
 * ** Completely selling an item should now refresh the help window to the new
 *    selected item's help description. Fix made by Arisu.
 * * Optimization Update!
 * ** Non-removable equipment restrictions for the equipment scene are now
 *    better optimized. Update made by Olivia.
 * 
 * Version 1.23: April 2, 2021
 * * Optimization Update!
 * ** Plugin should run more optimized.
 * 
 * Version 1.22: March 26, 2021
 * * Documentation Update!
 * ** Added "VisuStella MZ Compatibility" section for detailed compatibility
 *    explanations with the VisuMZ_4_BreakShields plugin.
 * 
 * Version 1.21: March 5, 2021
 * * Feature Update!
 * ** Custom equipment slots are disabled during Battle Testing for better
 *    accuracy and results.
 * 
 * Version 1.20: February 26, 2021
 * * Documentation Update!
 * ** Help file updated for new features.
 * * New Features!
 * ** New Plugin Parameters added by Irina and sponsored by AndyL:
 * *** Plugin Parameters > Shop Menu Settings > Switches > Switch: Buy
 * *** Plugin Parameters > Shop Menu Settings > Switches > Switch: Sell
 * **** Buying/selling items in the Shop Scene turns this Switch to ON.
 * **** Switch reverts to OFF whenever the Shop Scene opens.
 * **** These switches can be used after a "Shop Processing" event command to
 *      determine if the player has bought an item, bought and sold an item,
 *      sold an item, or neither.
 * 
 * Version 1.19: January 29, 2021
 * * Documentation Update!
 * ** Help file updated for new features.
 * * New Features!
 * ** New notetags added by Irina.
 * *** <Equip Copy Limit: x>
 * **** Sets a maximum number of copies that the actor can wear of this
 *      equipment. Usage Example: Actors can only equip one copy of the
 *      "One-of-a-Kind Ring" on at any time despite having empty accessory
 *      slots because the ring has a <Equip Copy Limit: 1> notetag.
 * *** <Equip Weapon Type Limit: x>
 * **** This weapon cannot be equipped with other weapons of the same type once
 *      the limited amount has been reached. Usage Example: A dualwielding
 *      warrior who can only equip one sword and a dagger but never two swords
 *      or two daggers because the swords and daggers all have the
 *      <Equip Weapon Type Limit: 1> notetags on them.
 * *** <Equip Armor Type Limit: x>
 * **** This armor cannot be equipped with other armors of the same type once
 *      the limited amount has been reached. Usage Example: People cannot equip
 *      more than two glove accessories on at a time because the glove is a
 *      "Glove" armor-type and each glove item has the
 *      <Equip Armor Type Limit: 2> notetags on them.
 * 
 * Version 1.18: January 15, 2021
 * * Bug Fixes!
 * ** Pressing "Shift" to remove equipment will now refresh the status window
 *    unlike before. Fix made by Olivia.
 * * Documentation Update!
 * ** Help file updated for new features.
 * * New Feature!
 * ** New Plugin Parameters added
 * *** Plugin Parameters > Item Menu Settings > Background Type
 * 
 * Version 1.17: January 1, 2021
 * * Bug Fixes!
 * ** Equipping should be working properly again. Fix made by Yanfly.
 * 
 * Version 1.16: December 25, 2020
 * * Bug Fixes!
 * ** Equip-Adjust HP/MP should work properly now. Fix made by Yanfly.
 * * Documentation Update!
 * ** Added more clarity for <JS Item Enable> to state that if the VisuStella
 *    Battle Core is installed, then all battle scope items are visible, but
 *    not necessarily enabled if they are disabled otherwise.
 * 
 * Version 1.15: December 18, 2020
 * * Bug Fixes!
 * ** RPG Maker MZ Bug: Unusable items on an individual-actor basis will no
 *    longer be overwritten by party-based usability for battle. Fix by Yanfly.
 * * Documentation Update!
 * ** Added more clarity for <JS Item Enable> to state that it removes the
 *    usable item from visibility as well if the actor unable to use it is the
 *    only person in the party.
 * 
 * Version 1.14: December 11, 2020
 * * Compatibility Update!
 * ** Added compatibility functionality for future plugins.
 * 
 * Version 1.13: December 4, 2020
 * * Documentation Update!
 * ** Added documentation for new feature(s)!
 * * New Features!
 * ** New Plugin Commands added by Arisu!
 * *** Actor: Change Equip Slots
 * *** Actor: Reset Equip Slots
 * **** These plugin commands allow you to forcefully change the equip slots
 *      available to an actor regardless of the slots provided by its class as
 *      well as reset them.
 * 
 * Version 1.12: November 15, 2020
 * * Optimization Update!
 * ** Plugin should run more optimized.
 * 
 * Version 1.11: November 8, 2020
 * * Bug Fix!
 * ** Font size ratio for the shop status window now scales to a hard coded
 *    value to prevent smaller font sizes from expanding icon sizes. Fix made
 *    by Arisu.
 * * Feature Update!
 * ** Currency display in the shop menu is now reflected upon how the plugin
 *    parameters set them to display. Update made by Arisu.
 * 
 * Version 1.10: November 1, 2020
 * * Feature Update!
 * ** Modern Controls compatibility with Core Engine no longer enables the
 *    Item Categories window and child classes to utilize the Home/End keys.
 * 
 * Version 1.09: October 25, 2020
 * * Bug Fixes!
 * ** "All Items" category should now display the "Items" text. Fix by Irina.
 * ** WType, AType, and EType categories now work with text. Fix by Irina.
 *
 * Version 1.08: October 18, 2020
 * * Compatibility Update!
 * ** Plugins should be more compatible with one another.
 * 
 * Version 1.07: October 11, 2020
 * * Bug Fixes!
 * ** XParams and SParams in the Window_EquipStatus window will no longer show
 *    a non-percentile difference if the original value is not a whole value.
 *    Fix made by Yanfly.
 * 
 * Version 1.06: October 4, 2020
 * * Bug Fixes!
 * ** Select Item event command now displays the default amount of columns
 *    instead of whatever setting is made with the plugin parameters.
 * 
 * Version 1.05: September 27, 2020
 * * Bug Fixes!
 * ** When using the updated shop layout, leaving the sell option will no
 *    longer cause the dummy window to appear.
 * * Documentation Update
 * ** "Use Updated Layout" plugin parameters now have the added clause:
 *    "This will override the Core Engine windows settings." to reduce
 *    confusion. Added by Irina.
 * 
 * Version 1.04: September 13, 2020
 * * Bug Fixes!
 * ** Pressing Shift to quickly remove equipment should no longer crash the
 *    game. This will also clear the help window text. Fix made by Arisu.
 * 
 * Version 1.03: September 6, 2020
 * * Bug Fixes!
 * ** If both Optimize and Clear commands have been removed and using modern
 *    controls, pressing up at the top of the slot window list will not go to
 *    the window. Fix made by Yanfly.
 * ** If both Optimize and Clear commands have been removed, the window will no
 *    longer appear and the slot window will be moved upward to fill any empty
 *    spaces. Fix made by Yanfly.
 * * New Features!
 * ** New Plugin Parameter added in NEW! Label to let you adjust the font face.
 * ** New Plugin Parameters added in Equip Menu Scene Settings for disabling
 *    the back rectangles and/or changing their colors.
 * ** New Plugin Parameters added in Shop Status Window Settings for disabling
 *    the back rectangles and/or changing their colors.
 * 
 * Version 1.02: August 30, 2020
 * * Documentation Fix!
 * ** Added: NOTE: Regarding Damage Labels
 * *** If Visu_1_BattleCore is installed, priority goes to its Damage Style
 *   settings. The label displayed is based on the damage style settings in
 *   place for that specific skill or item.
 * *** Go to Battle Core > Plugin Parameters > Damage Settings > Style List >
 *   pick the damage style you want to edit > Damage Label and change the
 *   text settings you'd like there.
 * *** Documentation update added by Yanfly.
 * 
 * Version 1.01: August 23, 2020
 * * Added failsafe to prevent non-existent equipment (because the database
 *   entries have been deleted) from being equipped as initial equipment.
 *   Fix made by Olivia.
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
 * @command ActorChangeEquipSlots
 * @text Actor: Change Equip Slots
 * @desc Forcefully change the actor(s) equip slots.
 * These will persist through class changes.
 *
 * @arg Actors:arraynum
 * @text Actor ID(s)
 * @type actor[]
 * @desc Select which Actor ID(s) to affect.
 * @default ["1"]
 * 
 * @arg Slots:arraystr
 * @text Equip Slots
 * @type string[]
 * @desc Insert the equip slots you want the actor(s) to have.
 * These entries are case-sensitive.
 * @default ["Weapon","Shield","Head","Body","Accessory"]
 *
 * @ --------------------------------------------------------------------------
 *
 * @command ActorResetEquipSlots
 * @text Actor: Reset Equip Slots
 * @desc Reset any forced equip slots for the actor(s).
 * Equip slots will then be based on class.
 *
 * @arg Actors:arraynum
 * @text Actor ID(s)
 * @type actor[]
 * @desc Select which Actor ID(s) to affect.
 * @default ["1"]
 *
 * @ --------------------------------------------------------------------------
 *
 * @command Separator_Purify
 * @text -
 * @desc -
 *
 * @ --------------------------------------------------------------------------
 *
 * @command PurifyActors
 * @text Purify: Target Actor(s)
 * @desc Purifies target actor(s) of any cursed weapons or armors.
 * Cannot be used in battle.
 *
 * @arg Actors:arraynum
 * @text Actor ID(s)
 * @type actor[]
 * @desc Select which Actor ID(s) to affect.
 * @default ["1"]
 *
 * @ --------------------------------------------------------------------------
 *
 * @command PurifyParty
 * @text Purify: Whole Party
 * @desc Purifies whole party of any cursed weapons or armors.
 * Cannot be used in battle.
 *
 * @ --------------------------------------------------------------------------
 *
 * @command Separator_Shop
 * @text -
 * @desc -
 *
 * @ --------------------------------------------------------------------------
 *
 * @command BatchShop
 * @text Shop: Advanced
 * @desc Make it easier to put together inventories for a shop.
 * WARNING: Does not allow for event-specific prices.
 *
 * @arg Step1
 * @text Step 1: Item ID's
 *
 * @arg Step1Start:num
 * @text Range Start
 * @parent Step1
 * @type item
 * @desc Select which Item ID to start from.
 * @default 1
 *
 * @arg Step1End:num
 * @text Range End
 * @parent Step1
 * @type item
 * @desc Select which Item ID to end at.
 * @default 4
 *
 * @arg Step2
 * @text Step 2: Weapon ID's
 *
 * @arg Step2Start:num
 * @text Range Start
 * @parent Step2
 * @type weapon
 * @desc Select which Weapon ID to start from.
 * @default 1
 *
 * @arg Step2End:num
 * @text Range End
 * @parent Step2
 * @type weapon
 * @desc Select which Weapon ID to end at.
 * @default 4
 *
 * @arg Step3
 * @text Step 3: Armor ID's
 *
 * @arg Step3Start:num
 * @text Range Start
 * @parent Step3
 * @type armor
 * @desc Select which Armor ID to start from.
 * @default 1
 *
 * @arg Step3End:num
 * @text Range End
 * @parent Step3
 * @type armor
 * @desc Select which Armor ID to end at.
 * @default 4
 *
 * @arg PurchaseOnly:eval
 * @text Step 4: Purchase Only?
 * @type boolean
 * @on Purchase-Only
 * @off Sell Accessible
 * @desc Make the shop purchase-only?
 * @default false
 * 
 * @arg Optional
 * 
 * @arg Blacklist:arraystr
 * @text Blacklisted Categories
 * @parent Optional
 * @type string[]
 * @desc A list of categories to blacklist from the shop.
 * Not used if empty. Mark categories with <Category: x>
 * @default []
 * 
 * @arg Whitelist:arraystr
 * @text Whitelisted Categories
 * @parent Optional
 * @type string[]
 * @desc A list of categories to whitelist for the shop.
 * Not used if empty. Mark categories with <Category: x>
 * @default []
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
 * @param ItemsEquipsCore
 * @default Plugin Parameters
 *
 * @param ATTENTION
 * @default READ THE HELP FILE
 *
 * @param BreakSettings
 * @text --------------------------
 * @default ----------------------------------
 *
 * @param ItemScene:struct
 * @text Item Menu Settings
 * @type struct<ItemScene>
 * @desc Change the Item Menu Scene settings.
 * @default {"General":"","EnableLayout:eval":"true","LayoutStyle:str":"upper/left","ListWindow":"","ListWindowCols:num":"1","ItemQt":"","MaxItems:num":"99","MaxWeapons:num":"99","MaxArmors:num":"99","ItemQuantityFmt:str":"×%1","ItemQuantityFontSize:num":"22","ShopStatusWindow":"","ShowShopStatus:eval":"true","ItemSceneAdjustItemList:eval":"true","ItemMenuStatusRect:func":"\"const width = this.statusWidth();\\nconst height = this._itemWindow.height;\\nconst x = Graphics.boxWidth - width;\\nconst y = this._itemWindow.y;\\nreturn new Rectangle(x, y, width, height);\"","ButtonAssist":"","buttonAssistCategory:str":"Switch Category"}
 *
 * @param Categories:struct
 * @text Item Categories
 * @parent ItemScene:struct
 * @type struct<Categories>
 * @desc Change the categories displayed in the Item/Shop menus.
 * @default {"MainList":"","List:arraystruct":"[\"{\\\"Type:str\\\":\\\"FieldUsable\\\",\\\"Icon:num\\\":\\\"208\\\"}\",\"{\\\"Type:str\\\":\\\"BattleUsable\\\",\\\"Icon:num\\\":\\\"218\\\"}\",\"{\\\"Type:str\\\":\\\"NeverUsable\\\",\\\"Icon:num\\\":\\\"302\\\"}\",\"{\\\"Type:str\\\":\\\"AllWeapons\\\",\\\"Icon:num\\\":\\\"97\\\"}\",\"{\\\"Type:str\\\":\\\"EType:2\\\",\\\"Icon:num\\\":\\\"128\\\"}\",\"{\\\"Type:str\\\":\\\"EType:3\\\",\\\"Icon:num\\\":\\\"131\\\"}\",\"{\\\"Type:str\\\":\\\"EType:4\\\",\\\"Icon:num\\\":\\\"137\\\"}\",\"{\\\"Type:str\\\":\\\"EType:5\\\",\\\"Icon:num\\\":\\\"145\\\"}\",\"{\\\"Type:str\\\":\\\"KeyItems\\\",\\\"Icon:num\\\":\\\"195\\\"}\"]","Style:str":"icon","TextAlign:str":"center","Vocabulary":"","HiddenItemA:str":"Special Items","HiddenItemB:str":"Unique Items","Consumable:str":"Consumable","Nonconsumable:str":"Nonconsumable","AlwaysUsable:str":"Usable","BattleUsable:str":"Battle","FieldUsable:str":"Field","NeverUsable:str":"Materials"}
 *
 * @param New:struct
 * @text NEW! Labels
 * @parent ItemScene:struct
 * @type struct<NewLabel>
 * @desc Change how NEW! Labels apply to your game project.
 * @default {"Enable:eval":"true","Icon:num":"0","Text:str":"NEW!","FontColor:str":"17","FontFace:str":"Verdana","FontSize:str":"16","FadeLimit:num":"360","FadeSpeed:num":"4","OffsetX:num":"0","OffsetY:num":"4"}
 *
 * @param EquipScene:struct
 * @text Equip Menu Settings
 * @type struct<EquipScene>
 * @desc Adjust the settings regarding the Equip Menu Scene.
 * @default {"General":"","EnableLayout:eval":"true","ParamValueFontSize:num":"22","MenuPortraits:eval":"true","DrawPortraitJS:func":"\"// Declare Variables\\nconst lineHeight = this.lineHeight();\\nconst padding = this.itemPadding();\\nconst x1 = padding;\\nconst x2 = this.innerWidth - 128 - padding;\\n\\n// Draw Menu Image\\nthis.drawItemActorMenuImage(this._actor, 0, 0, this.innerWidth, this.innerHeight);\\n\\n// Draw Data\\nthis.drawActorName(this._actor, x1, lineHeight * 0);\\nthis.drawActorClass(this._actor, x1, lineHeight * 1);\\nthis.drawActorIcons(this._actor, x1, lineHeight * 2);\\nthis.drawActorLevel(this._actor, x2, lineHeight * 0);\\nthis.placeBasicGauges(this._actor, x2, lineHeight * 1);\"","DrawFaceJS:func":"\"// Declare Variables\\nconst lineHeight = this.lineHeight();\\nconst gaugeLineHeight = this.gaugeLineHeight();\\nconst x = Math.floor(this.innerWidth / 2);\\nconst limitHeight = this.innerHeight - (this.actorParams().length * lineHeight);\\nconst actorX = Math.floor((x - ImageManager.faceWidth) / 2);\\nconst actorY = Math.max(0, Math.floor((limitHeight - ImageManager.faceHeight) / 2));\\nlet dataHeight = lineHeight * 3;\\ndataHeight += gaugeLineHeight * ($dataSystem.optDisplayTp ? 3 : 2);\\nconst dataY = Math.max(0, Math.floor((limitHeight - dataHeight) / 2));\\n\\n// Draw Data\\nthis.drawActorFace(this._actor, actorX, actorY, ImageManager.faceWidth, ImageManager.faceHeight);\\nthis.drawActorIcons(this._actor, actorX + 16, actorY + ImageManager.faceHeight - lineHeight);\\nthis.drawActorName(this._actor, x, dataY + lineHeight * 0);\\nthis.drawActorLevel(this._actor, x, dataY + lineHeight * 1);\\nif (this.innerHeight > 444) {\\n    this.drawActorClass(this._actor, x, dataY + lineHeight * 2);\\n    this.placeBasicGauges(this._actor, x, dataY + lineHeight * 3);\\n} else {\\n    this.placeBasicGauges(this._actor, x, dataY + lineHeight * 2);\\n}\"","DrawParamJS:func":"\"// Declare variables\\nconst params = this.actorParams();\\nconst lineHeight = this.lineHeight();\\nconst padding = this.itemPadding();\\nconst baseX = 0;\\nconst baseY = this.innerHeight - params.length * lineHeight;\\nconst baseWidth = this.innerWidth;\\nconst valueFontSize = this.paramValueFontSize();\\n\\n// Calculate Widths\\nlet paramNameWidth = Math.max(...params.map(param => this.textWidth(TextManager.param(param))));\\nparamNameWidth += padding * 2;\\nif (this.isUseParamNamesWithIcons()) {\\n    const standardWidth = ImageManager.standardIconWidth || 32;\\n    paramNameWidth += standardWidth + 4;\\n}\\nlet arrowWidth = this.rightArrowWidth();\\nconst totalDivides = this.innerWidth >= 500 ? 3 : 2;\\nlet paramValueWidth = Math.floor((baseWidth - paramNameWidth - arrowWidth) / totalDivides);\\nparamNameWidth = baseWidth - (paramValueWidth * totalDivides) - arrowWidth;\\n\\n// Draw Parameters\\nlet x = baseX;\\nlet y = baseY;\\nlet value = 0;\\nlet diffValue = 0;\\nlet alter = 2;\\nfor (const paramId of params) {\\n    // Draw Param Name\\n    this.drawItemDarkRect(x, y, paramNameWidth, lineHeight, alter);\\n    this.drawUpdatedParamName(paramId, x, y, paramNameWidth);\\n    this.resetFontSettings();\\n    x += paramNameWidth;\\n\\n    // Draw Param Before\\n    this.contents.fontSize = valueFontSize;\\n    this.drawItemDarkRect(x, y, paramValueWidth, lineHeight, alter);\\n    this.drawUpdatedBeforeParamValue(paramId, x, y, paramValueWidth);\\n    this.resetFontSettings();\\n    x += paramValueWidth;\\n\\n    // Draw Arrow\\n    this.drawItemDarkRect(x, y, arrowWidth, lineHeight, alter);\\n    this.drawRightArrow(x, y);\\n    x += arrowWidth;\\n\\n    // Draw Param After\\n    this.contents.fontSize = valueFontSize;\\n    this.drawItemDarkRect(x, y, paramValueWidth, lineHeight, alter);\\n    this.drawUpdatedAfterParamValue(paramId, x, y, paramValueWidth);\\n    x += paramValueWidth;\\n\\n    // Draw Param Change\\n    if (totalDivides > 2) {\\n        this.drawItemDarkRect(x, y, paramValueWidth, lineHeight, alter);\\n        this.drawUpdatedParamValueDiff(paramId, x, y, paramValueWidth);\\n    }\\n\\n    // Prepare Next Parameter\\n    x = baseX;\\n    y += lineHeight;\\n    alter = alter === 2 ? 1 : 2;\\n}\"","LayoutStyle:str":"upper/right","StatusWindowWidth:num":"312","DrawBackRect:eval":"true","BackRectColor:str":"19","CursedTextPopup:json":"\"%1 is cursed by %3%2!\"","Command":"","CmdStyle:str":"auto","CmdTextAlign:str":"center","CmdIconEquip:num":"136","equipCmdDesc:json":"\"Pick and choose equipment to change.\"","CommandAddOptimize:eval":"true","optimizeCmdDesc:json":"\"Equip the strongest available equipment.\"","CmdIconOptimize:num":"137","CommandAddClear:eval":"true","clearCmdDesc:json":"\"Remove all available equipment.\"","CmdIconClear:num":"135","RemoveEquip":"","RemoveEquipIcon:num":"16","RemoveEquipText:str":"Remove","ShiftShortcutKey:eval":"true","Rulings":"","EquipAdjustHpMp:eval":"true","NonRemoveETypes:arraynum":"[]","NonOptimizeETypes:arraynum":"[]","ButtonAssist":"","buttonAssistRemove:str":"Unequip"}
 *
 * @param ShopScene:struct
 * @text Shop Menu Settings
 * @type struct<ShopScene>
 * @desc Change the Shop Menu Scene settings.
 * @default {"General":"","EnableLayout:eval":"true","LayoutStyle:str":"upper/left","Command":"","CmdHideDisabled:eval":"true","CmdStyle:str":"auto","CmdTextAlign:str":"center","CmdIconBuy:num":"208","CmdIconSell:num":"314","CmdIconCancel:num":"82","CmdCancelRename:str":"Exit","Prices":"","SellPriceRate:num":"0.50","BuyPriceJS:func":"\"// Declare variables\\nlet item = arguments[0];\\nlet price = arguments[1];\\n\\n// Return the finalized price\\nreturn price;\"","SellPriceJS:func":"\"// Declare variables\\nlet item = arguments[0];\\nlet price = arguments[1];\\n\\n// Return the finalized price\\nreturn price;\"","ButtonAssist":"","buttonAssistSmallIncrement:str":"-1/+1","buttonAssistLargeIncrement:str":"-10/+10"}
 *
 * @param StatusWindow:struct
 * @text Shop Status Window
 * @parent ShopScene:struct
 * @type struct<StatusWindow>
 * @desc Change the Item Status Window settings.
 * @default {"General":"","Width:num":"352","ParamChangeFontSize:num":"22","Translucent:num":"64","DrawBackRect:eval":"true","BackRectColor:str":"19","EquipData":"","EquipDataStyle:str":"compare","EquipDataCompare":"","AlreadyEquipMarker:str":"E","CannotEquipMarker:str":"-","NoChangeMarker:str":"-","DrawEquipData:func":"\"// Set Variables\\nconst lineHeight = this.lineHeight();\\nconst paramheight = this.gaugeLineHeight() + 8;\\nlet x = 0;\\nlet y = 0;\\nlet width = this.innerWidth;\\nlet height = this.innerHeight;\\nlet hw = Math.floor(width / 2);\\nlet hx = x + width - hw;\\n\\n// Draw Item Name, Type, and Quantity\\nthis.drawItemName(this._item, x + this.itemPadding(), y, width - this.itemPadding() * 2);\\nthis.drawItemDarkRect(x, y, width);\\ny += lineHeight;\\nif (this.drawItemEquipType(x, y, hw)) y += 0;\\nif (this.drawItemQuantity(hx, y, hw)) y += lineHeight;\\n\\n// Draw Parameter Names\\nconst params = this.actorParams();\\nconst backY = y;\\ny = height - (params.length * paramheight) - 4;\\nlet paramX = x;\\nlet paramWidth = 0;\\nlet tableY = y;\\nfor (const paramId of params) {\\n    paramWidth = Math.max(this.drawParamName(paramId, x + 4, y + 4, width), paramWidth);\\n    y += paramheight;\\n}\\n\\n// Draw Actor Data\\nconst actorMax = $gameParty.maxBattleMembers();\\nconst actorWidth = Math.floor((width - paramWidth) / actorMax);\\nparamWidth = width - (actorWidth * actorMax);\\nfor (const actor of $gameParty.battleMembers()) {\\n    const index = $gameParty.battleMembers().indexOf(actor);\\n    const actorX = paramX + paramWidth + (index * actorWidth);\\n    this.changePaintOpacity(actor.canEquip(this._item));\\n    this.drawActorCharacter(actor, actorX + (actorWidth / 2), tableY);\\n    let actorY = tableY;\\n\\n    // Draw Parameter Changes\\n    for (const paramId of params) {\\n        const diffY = actorY - ((lineHeight - paramheight) / 2);\\n        this.drawActorParamDifference(actor, paramId, actorX, diffY, actorWidth);\\n        actorY += paramheight;\\n    }\\n}\\n\\n// Draw Back Rectangles\\nthis.drawItemDarkRect(paramX, backY, paramWidth, tableY - backY);\\nfor (let i = 0; i < actorMax; i++) {\\n    const actorX = paramX + paramWidth + (i * actorWidth);\\n    this.drawItemDarkRect(actorX, backY, actorWidth, tableY - backY);\\n}\\nfor (const paramId of params) {\\n    this.drawItemDarkRect(paramX, tableY, paramWidth, paramheight);\\n    for (let i = 0; i < actorMax; i++) {\\n        const actorX = paramX + paramWidth + (i * actorWidth);\\n        this.drawItemDarkRect(actorX, tableY, actorWidth, paramheight);\\n    }\\n    tableY += paramheight;\\n}\"","EquipDataClassic":"","ClassicWeaponParameters:arraystr":"[\"HIT\"]","ClassicArmorParameters:arraystr":"[\"EVA\"]","DrawEquipClassicData:func":"\"// Set Variables\\nconst lineHeight = this.lineHeight();\\nlet x = 0;\\nlet y = 0;\\nlet width = this.innerWidth;\\nlet height = this.innerHeight;\\nlet hw = Math.floor(width / 2);\\nlet hx = x + width - hw;\\n\\n// Draw Item Name, Type, and Quantity\\nthis.drawItemName(this._item, x + this.itemPadding(), y, width - this.itemPadding() * 2);\\nthis.drawItemDarkRect(x, y, width);\\ny += lineHeight;\\nif (this.drawItemEquipType(x, y, hw)) y += 0;\\nif (this.drawItemQuantity(hx, y, hw)) y += lineHeight;\\n\\n// Draw Item Weapon Type or Armor Type\\nif (this.drawItemEquipSubType(x, y, width)) y += lineHeight;\\n\\n// Draw Parameter Values\\nconst params = this.actorParams();\\nfor (const paramId of params) {\\n    if (this.isCustomParameter(paramId)) continue;\\n    this.drawActorParamClassic(paramId, x, y, width);\\n    y += lineHeight;\\n}\\n\\n// Draw Custom Entries\\ny = this.drawItemCustomEntries(x, y, width);\\n\\n// Fill Rest of the Window\\nthis.drawItemDarkRect(x, y, width, height - y);\"","EquipDataDouble":"","DoubleWeaponParameters:arraystr":"[\"HIT\",\"CNT\"]","DoubleArmorParameters:arraystr":"[\"EVA\",\"GRD\"]","DrawEquipDoubleData:func":"\"// Set Variables\\nconst lineHeight = this.lineHeight();\\nlet x = 0;\\nlet y = 0;\\nlet width = this.innerWidth;\\nlet height = this.innerHeight;\\nlet hw = Math.floor(width / 2);\\nlet hx = x + width - hw;\\n\\n// Draw Item Name, Type, and Quantity\\nthis.drawItemName(this._item, x + this.itemPadding(), y, width - this.itemPadding() * 2);\\nthis.drawItemDarkRect(x, y, width);\\ny += lineHeight;\\nif (this.drawItemEquipType(x, y, hw)) y += 0;\\nif (this.drawItemQuantity(hx, y, hw)) y += lineHeight;\\n\\n// Draw Item Weapon Type or Armor Type\\nif (this.drawItemEquipSubType(x, y, width)) y += lineHeight;\\n\\n// Draw Parameter Values\\nconst params = this.actorParams();\\nfor (const paramId of params) {\\n    if (this.isCustomParameter(paramId)) continue;\\n    this.drawActorParamClassic(paramId, x, y, hw);\\n    if (x === hw) {\\n        y += lineHeight;\\n        x = 0;\\n    } else {\\n        x = hw;\\n    }\\n}\\n// Realign\\nif (x === hw) {\\n    this.drawItemDarkRect(hw, y, hw, lineHeight);\\n    y += lineHeight;\\n    x = 0;\\n}\\n\\n// Draw Custom Entries\\ny = this.drawItemCustomEntries(x, y, width);\\n\\n// Fill Rest of the Window\\nthis.drawItemDarkRect(x, y, width, height - y);\"","EquipDelayMS:num":"240","ItemData":"","ItemGeneral":"","MaxIcons:num":"8","MultiplierStandard:num":"1000000","DrawItemData:func":"\"const lineHeight = this.lineHeight();\\nlet x = 0;\\nlet y = 0;\\nlet width = this.innerWidth;\\nlet height = this.innerHeight;\\nlet hw = Math.floor(width / 2);\\nlet hx = x + width - hw;\\n\\n// Draw Item Name and Quantity\\nthis.drawItemName(this._item, x + this.itemPadding(), y, width - this.itemPadding() * 2);\\nthis.drawItemDarkRect(x, y, width);\\ny += lineHeight;\\n\\n// Draw Main Item Properties\\nif (this.drawItemConsumable(x, y, hw)) y += 0;\\nif (this.drawItemQuantity(hx, y, hw)) y += lineHeight;\\nif (this._item.occasion < 3) {\\n    y = this.drawItemDamage(x, y, width);\\n    y = this.drawItemEffects(x, y, width);\\n}\\ny = this.drawItemCustomEntries(x, y, width);\\n\\n// Draw Remaining Item Properties\\nif (this._item.occasion < 3) {\\n    if (this.drawItemOccasion(x, y, hw)) y += 0;\\n    if (this.drawItemScope(hx, y, hw)) y += lineHeight;\\n    if (this.drawItemHitType(x, y, hw)) y += 0;\\n    if (this.drawItemSuccessRate(hx, y, hw)) y += lineHeight;\\n    if (this.drawItemSpeed(x, y, hw)) y += 0;\\n    if (this.drawItemRepeats(hx, y, hw)) y += lineHeight;\\n}\\n\\n// Fill Rest of the Window\\nthis.drawItemDarkRect(x, y, width, height - y);\"","Vocabulary":"","LabelConsume:str":"Consumable","Consumable:str":"✔","NotConsumable:str":"✘","Occasions":"","Occasion0:str":"Anytime Use","Occasion1:str":"Battle-Only","Occasion2:str":"Field-Only","Occasion3:str":"-","Scope":"","Scope0:str":"No Target","Scope1:str":"1 Foe","Scope2:str":"All Foes","Scope3:str":"Random Foe","Scope4:str":"2 Random Foes","Scope5:str":"3 Random Foes","Scope6:str":"4 Random Foes","Scope7:str":"1 Ally","Scope8:str":"Alive Allies","Scope9:str":"Dead Ally","Scope10:str":"Dead Allies","Scope11:str":"User","Scope12:str":"Any Ally","Scope13:str":"All Allies","Scope14:str":"Everybody","BattleCore":"","ScopeRandomAny:str":"%1 Random Units","ScopeRandomEnemies:str":"%1 Random Foes","ScopeRandomAllies:str":"%1 Random Allies","ScopeAlliesButUser:str":"Other Allies","ScopeAllyOrEnemy:str":"Ally/Enemy","ScopeEnemyOrAlly:str":"Enemy/Ally","LabelSpeed:str":"Speed","Speed2000:str":"Fastest","Speed1000:str":"Faster","Speed1:str":"Fast","Speed0:str":"Normal","SpeedNeg999:str":"Slow","SpeedNeg1999:str":"Slower","SpeedNeg2000:str":"Slowest","LabelSuccessRate:str":"Accuracy","LabelRepeats:str":"Hits","LabelHitType:str":"Type","HitType0:str":"Neutral","HitType1:str":"Physical","HitType2:str":"Magical","LabelElement:str":"Element","ElementWeapon:str":"\\I[97]Weapon","ElementNone:str":"\\I[160]No Element","DamageType":"","DamageType1:str":"%1 Damage Multiplier","DamageType2:str":"%1 Damage Multiplier","DamageType3:str":"%1 Recovery Multiplier","DamageType4:str":"%1 Recovery Multiplier","DamageType5:str":"%1 Drain Multiplier","DamageType6:str":"%1 Drain Multiplier","Effects":"","LabelRecoverHP:str":"%1 Recovery","LabelRecoverMP:str":"%1 Recovery","LabelRecoverTP:str":"%1 Recovery","LabelSelfGainTP:str":"User %1","LabelDamageHP:str":"%1 Damage","LabelDamageMP:str":"%1 Damage","LabelDamageTP:str":"%1 Damage","LabelApply:str":"Applies","LabelRemove:str":"Removes","EquipType":"","WeaponType:str":"Weapon Type","ArmorType:str":"Armor Type","NoEquipTypeResult:str":"-"}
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
 * Item Menu Scene Settings
 * ----------------------------------------------------------------------------
 */
/*~struct~ItemScene:
 *
 * @param General
 *
 * @param EnableLayout:eval
 * @text Use Updated Layout
 * @parent General
 * @type boolean
 * @on Use
 * @off Don't Use
 * @desc Use the Updated Item Menu Layout provided by this plugin?
 * This will override the Core Engine windows settings.
 * @default true
 *
 * @param LayoutStyle:str
 * @text Layout Style
 * @parent General
 * @type select
 * @option Upper Help, Left Input
 * @value upper/left
 * @option Upper Help, Right Input
 * @value upper/right
 * @option Lower Help, Left Input
 * @value lower/left
 * @option Lower Help, Right Input
 * @value lower/right
 * @desc If using an updated layout, how do you want to style
 * the menu scene layout?
 * @default upper/left
 *
 * @param ListWindow
 * @text List Window
 *
 * @param ListWindowCols:num
 * @text Columns
 * @parent ListWindow
 * @type number
 * @min 1
 * @desc Number of maximum columns.
 * @default 1
 *
 * @param ItemQt
 * @text Item Quantity
 *
 * @param MaxItems:num
 * @text Item Max
 * @parent ItemQt
 * @desc The default maximum quantity for items.
 * @default 99
 *
 * @param MaxWeapons:num
 * @text Weapon Max
 * @parent ItemQt
 * @desc The default maximum quantity for weapons.
 * @default 99
 *
 * @param MaxArmors:num
 * @text Armor Max
 * @parent ItemQt
 * @desc The default maximum quantity for armors.
 * @default 99
 *
 * @param ItemQuantityFmt:str
 * @text Quantity Format
 * @parent ItemQt
 * @desc How to display an item's quantity.
 * %1 - Item Quantity
 * @default ×%1
 *
 * @param ItemQuantityFontSize:num
 * @text Font Size
 * @parent ItemQt
 * @desc Default font size for item quantity.
 * @default 22
 *
 * @param ShopStatusWindow
 * @text Shop Status Window
 *
 * @param ShowShopStatus:eval
 * @text Show in Item Menu?
 * @parent ShopStatusWindow
 * @type boolean
 * @on Show
 * @off Don't Show
 * @desc Show the Shop Status Window in the Item Menu?
 * This is enabled if the Updated Layout is on.
 * @default true
 *
 * @param ItemSceneAdjustItemList:eval
 * @text Adjust List Window?
 * @parent ShopStatusWindow
 * @type boolean
 * @on Adjust
 * @off Don't
 * @desc Automatically adjust the Item List Window in the Item Menu if using the Shop Status Window?
 * @default true
 *
 * @param ItemMenuStatusBgType:num
 * @text Background Type
 * @parent ShopStatusWindow
 * @type select
 * @option 0 - Window
 * @value 0
 * @option 1 - Dim
 * @value 1
 * @option 2 - Transparent
 * @value 2
 * @desc Select background type for this window.
 * @default 0
 *
 * @param ItemMenuStatusRect:func
 * @text JS: X, Y, W, H
 * @parent ShopStatusWindow
 * @type note
 * @desc Code used to determine the dimensions for this Status Window in the Item Menu.
 * @default "const width = this.statusWidth();\nconst height = this._itemWindow.height;\nconst x = Graphics.boxWidth - width;\nconst y = this._itemWindow.y;\nreturn new Rectangle(x, y, width, height);"
 *
 * @param ButtonAssist
 * @text Button Assist Window
 *
 * @param buttonAssistCategory:str
 * @text Switch Category
 * @parent ButtonAssist
 * @desc Button assist text used for switching categories.
 * For VisuStella MZ's Core Engine's Button Assist Window.
 * @default Switch Category
 *
 */
/* ----------------------------------------------------------------------------
 * Item Categories
 * ----------------------------------------------------------------------------
 */
/*~struct~Categories:
 *
 * @param MainList
 * @text List
 * 
 * @param List:arraystruct
 * @text Category List
 * @parent MainList
 * @type struct<Category>[]
 * @desc A list of the item categories displayed in the Item/Shop menus.
 * @default ["{\"Type:str\":\"RegularItems\",\"Icon:num\":\"208\"}","{\"Type:str\":\"AllWeapons\",\"Icon:num\":\"97\"}","{\"Type:str\":\"AllArmors\",\"Icon:num\":\"137\"}","{\"Type:str\":\"KeyItems\",\"Icon:num\":\"195\"}"]
 *
 * @param Style:str
 * @text Category Style
 * @parent MainList
 * @type select
 * @option Text Only
 * @value text
 * @option Icon Only
 * @value icon
 * @option Icon + Text
 * @value iconText
 * @option Automatic
 * @value auto
 * @desc How do you wish to draw categorie entries in the Category Window?
 * @default icon
 *
 * @param TextAlign:str
 * @text Text Alignment
 * @parent MainList
 * @type combo
 * @option left
 * @option center
 * @option right
 * @desc Decide how you want the text to be aligned.
 * @default center
 *
 * @param Vocabulary
 *
 * @param HiddenItemA:str
 * @text Hidden Item A
 * @parent Vocabulary
 * @desc How this category is named in the Item Menu.
 * @default Special Items
 *
 * @param HiddenItemB:str
 * @text Hidden Item B
 * @parent Vocabulary
 * @desc How this category is named in the Item Menu.
 * @default Unique Items
 *
 * @param Consumable:str
 * @text Consumable
 * @parent Vocabulary
 * @desc How this category is named in the Item Menu.
 * @default Consumable
 *
 * @param Nonconsumable:str
 * @text Nonconsumable
 * @parent Vocabulary
 * @desc How this category is named in the Item Menu.
 * @default Nonconsumable
 *
 * @param AlwaysUsable:str
 * @text Always Usable
 * @parent Vocabulary
 * @desc How this category is named in the Item Menu.
 * @default Usable
 *
 * @param BattleUsable:str
 * @text Battle Usable
 * @parent Vocabulary
 * @desc How this category is named in the Item Menu.
 * @default Battle
 *
 * @param FieldUsable:str
 * @text Field Usable
 * @parent Vocabulary
 * @desc How this category is named in the Item Menu.
 * @default Field
 *
 * @param NeverUsable:str
 * @text Never Usable
 * @parent Vocabulary
 * @desc How this category is named in the Item Menu.
 * @default Materials
 *
 */
/* ----------------------------------------------------------------------------
 * Category Settings
 * ----------------------------------------------------------------------------
 */
/*~struct~Category:
 *
 * @param Type:str
 * @text Type
 * @type combo
 * @option AllItems
 * @option 
 * @option RegularItems
 * @option KeyItems
 * @option HiddenItemA
 * @option HiddenItemB
 * @option 
 * @option Consumable
 * @option Nonconsumable
 * @option 
 * @option AlwaysUsable
 * @option BattleUsable
 * @option FieldUsable
 * @option NeverUsable
 * @option 
 * @option AllWeapons
 * @option WType:x
 * @option 
 * @option AllArmors
 * @option AType:x
 * @option 
 * @option EType:x
 * @option 
 * @option Category:x
 * @option
 * @desc A list of the item categories displayed in the Item/Shop
 * menus. Replace x with ID numbers or text.
 * @default RegularItems
 *
 * @param Icon:num
 * @text Icon
 * @desc Icon used for this category.
 * Use 0 for no icon.
 * @default 0
 *
 * @param SwitchID:num
 * @text Visibility Switch
 * @type switch
 * @desc This Switch must be turned ON in order for the category to show.
 * Use 0 for no Switch requirement.
 * @default 0
 *
 * @param SortBy:str
 * @text Sorted By
 * @type select
 * @option ID
 * @option Name
 * @desc Sort this category (in Scene_Item and Scene_Shop only) this way.
 * @default ID
 *
 */
/* ----------------------------------------------------------------------------
 * New Label Settings
 * ----------------------------------------------------------------------------
 */
/*~struct~NewLabel:
 *
 * @param Enable:eval
 * @text Use NEW! Labels?
 * @type boolean
 * @on Use
 * @off Don't Use
 * @desc Use the NEW! Labels or not?
 * @default true
 *
 * @param Icon:num
 * @text Icon
 * @desc The icon index used to represent the NEW! text.
 * Use 0 to not draw any icons.
 * @default 0
 *
 * @param Text:str
 * @text Text
 * @desc The text written on the NEW! Label.
 * @default NEW!
 *
 * @param FontColor:str
 * @text Font Color
 * @parent Text:str
 * @desc Use #rrggbb for custom colors or regular numbers
 * for text colors from the Window Skin.
 * @default 17
 *
 * @param FontFace:str
 * @text Font Face
 * @parent Text:str
 * @desc Font face used for the NEW! Label.
 * @default Verdana
 *
 * @param FontSize:str
 * @text Font Size
 * @parent Text:str
 * @desc The font size used for the NEW! text.
 * @default 16
 *
 * @param FadeLimit:num
 * @text Fade Limit
 * @desc What's the upper opaque limit before reversing?
 * @default 360
 *
 * @param FadeSpeed:num
 * @text Fade Speed
 * @desc What's the fade speed of the NEW! Label?
 * @default 4
 *
 * @param OffsetX:num
 * @text Offset X
 * @desc How much to offset the NEW! Label's X position by.
 * @default 0
 *
 * @param OffsetY:num
 * @text Offset Y
 * @desc How much to offset the NEW! Label's Y position by.
 * @default 4
 *
 */
/* ----------------------------------------------------------------------------
 * Equip Menu Scene Settings
 * ----------------------------------------------------------------------------
 */
/*~struct~EquipScene:
 *
 * @param General
 *
 * @param EnableLayout:eval
 * @text Use Updated Layout
 * @parent General
 * @type boolean
 * @on Use
 * @off Don't Use
 * @desc Use the Updated Equip Layout provided by this plugin?
 * This will override the Core Engine windows settings.
 * @default true
 *
 * @param LayoutStyle:str
 * @text Layout Style
 * @parent General
 * @type select
 * @option Upper Help, Left Input
 * @value upper/left
 * @option Upper Help, Right Input
 * @value upper/right
 * @option Lower Help, Left Input
 * @value lower/left
 * @option Lower Help, Right Input
 * @value lower/right
 * @desc If using an updated layout, how do you want to style
 * the menu scene layout?
 * @default upper/right
 *
 * @param ParamValueFontSize:num
 * @text Param Font Size
 * @parent EnableLayout:eval
 * @desc The font size used for parameter values.
 * @default 22
 *
 * @param MenuPortraits:eval
 * @text Show Menu Portraits?
 * @parent EnableLayout:eval
 * @type boolean
 * @on Use Portraits
 * @off Use Faces
 * @desc If Main Menu Core is installed, display the Menu Portraits
 * instead of the actor's face in the status window?
 * @default true
 *
 * @param DrawPortraitJS:func
 * @text JS: Portrait Upper
 * @parent EnableLayout:eval
 * @type note
 * @desc If Menu Portraits are available, this is code used to draw
 * the upper data like this in the Status Window.
 * @default "// Declare Variables\nconst lineHeight = this.lineHeight();\nconst padding = this.itemPadding();\nconst x1 = padding;\nconst x2 = this.innerWidth - 128 - padding;\n\n// Draw Menu Image\nthis.drawItemActorMenuImage(this._actor, 0, 0, this.innerWidth, this.innerHeight);\n\n// Draw Data\nthis.drawActorName(this._actor, x1, lineHeight * 0);\nthis.drawActorClass(this._actor, x1, lineHeight * 1);\nthis.drawActorIcons(this._actor, x1, lineHeight * 2);\nthis.drawActorLevel(this._actor, x2, lineHeight * 0);\nthis.placeBasicGauges(this._actor, x2, lineHeight * 1);"
 *
 * @param DrawFaceJS:func
 * @text JS: Face Upper
 * @parent EnableLayout:eval
 * @type note
 * @desc If faces used used, this is code used to draw the upper
 * data like this in the Status Window.
 * @default "// Declare Variables\nconst lineHeight = this.lineHeight();\nconst gaugeLineHeight = this.gaugeLineHeight();\nconst x = Math.floor(this.innerWidth / 2);\nconst limitHeight = this.innerHeight - (this.actorParams().length * lineHeight);\nconst actorX = Math.floor((x - ImageManager.faceWidth) / 2);\nconst actorY = Math.max(0, Math.floor((limitHeight - ImageManager.faceHeight) / 2));\nlet dataHeight = lineHeight * 3;\ndataHeight += gaugeLineHeight * ($dataSystem.optDisplayTp ? 3 : 2);\nconst dataY = Math.max(0, Math.floor((limitHeight - dataHeight) / 2));\n\n// Draw Data\nthis.drawActorFace(this._actor, actorX, actorY, ImageManager.faceWidth, ImageManager.faceHeight);\nthis.drawActorIcons(this._actor, actorX + 16, actorY + ImageManager.faceHeight - lineHeight);\nthis.drawActorName(this._actor, x, dataY + lineHeight * 0);\nthis.drawActorLevel(this._actor, x, dataY + lineHeight * 1);\nif (this.innerHeight > 444) {\n    this.drawActorClass(this._actor, x, dataY + lineHeight * 2);\n    this.placeBasicGauges(this._actor, x, dataY + lineHeight * 3);\n} else {\n    this.placeBasicGauges(this._actor, x, dataY + lineHeight * 2);\n}"
 *
 * @param DrawParamJS:func
 * @text JS: Parameter Lower
 * @parent EnableLayout:eval
 * @type note
 * @desc Code to determine how parameters are drawn in the
 * Status Window.
 * @default "// Declare variables\nconst params = this.actorParams();\nconst lineHeight = this.lineHeight();\nconst padding = this.itemPadding();\nconst baseX = 0;\nconst baseY = this.innerHeight - params.length * lineHeight;\nconst baseWidth = this.innerWidth;\nconst valueFontSize = this.paramValueFontSize();\n\n// Calculate Widths\nlet paramNameWidth = Math.max(...params.map(param => this.textWidth(TextManager.param(param))));\nparamNameWidth += padding * 2;\nif (this.isUseParamNamesWithIcons()) {\n    const standardWidth = ImageManager.standardIconWidth || 32;\n    paramNameWidth += standardWidth + 4;\n}\nlet arrowWidth = this.rightArrowWidth();\nconst totalDivides = this.innerWidth >= 500 ? 3 : 2;\nlet paramValueWidth = Math.floor((baseWidth - paramNameWidth - arrowWidth) / totalDivides);\nparamNameWidth = baseWidth - (paramValueWidth * totalDivides) - arrowWidth;\n\n// Draw Parameters\nlet x = baseX;\nlet y = baseY;\nlet value = 0;\nlet diffValue = 0;\nlet alter = 2;\nfor (const paramId of params) {\n    // Draw Param Name\n    this.drawItemDarkRect(x, y, paramNameWidth, lineHeight, alter);\n    this.drawUpdatedParamName(paramId, x, y, paramNameWidth);\n    this.resetFontSettings();\n    x += paramNameWidth;\n\n    // Draw Param Before\n    this.contents.fontSize = valueFontSize;\n    this.drawItemDarkRect(x, y, paramValueWidth, lineHeight, alter);\n    this.drawUpdatedBeforeParamValue(paramId, x, y, paramValueWidth);\n    this.resetFontSettings();\n    x += paramValueWidth;\n\n    // Draw Arrow\n    this.drawItemDarkRect(x, y, arrowWidth, lineHeight, alter);\n    this.drawRightArrow(x, y);\n    x += arrowWidth;\n\n    // Draw Param After\n    this.contents.fontSize = valueFontSize;\n    this.drawItemDarkRect(x, y, paramValueWidth, lineHeight, alter);\n    this.drawUpdatedAfterParamValue(paramId, x, y, paramValueWidth);\n    x += paramValueWidth;\n\n    // Draw Param Change\n    if (totalDivides > 2) {\n        this.drawItemDarkRect(x, y, paramValueWidth, lineHeight, alter);\n        this.drawUpdatedParamValueDiff(paramId, x, y, paramValueWidth);\n    }\n\n    // Prepare Next Parameter\n    x = baseX;\n    y += lineHeight;\n    alter = alter === 2 ? 1 : 2;\n}"
 *
 * @param StatusWindowWidth:num
 * @text Status Window Width
 * @parent General
 * @desc The usual width of the status window if using the 
 * non-Updated Equip Menu Layout.
 * @default 312
 *
 * @param DrawBackRect:eval
 * @text Show Back Rectangles?
 * @parent General
 * @type boolean
 * @on Draw
 * @off Don't Draw
 * @desc Show back rectangles of darker colors to display information better?
 * @default true
 *
 * @param BackRectColor:str
 * @text Back Rectangle Color
 * @parent DrawBackRect:eval
 * @desc Use #rrggbb for custom colors or regular numbers
 * for text colors from the Window Skin.
 * @default 19
 *
 * @param CursedTextPopup:json
 * @text Cursed Equip Popup
 * @parent General
 * @type note
 * @desc %1 - Actor, %2 - Equip, %3 - Icon. Text codes allowed.
 * Requires VisuMZ_0_CoreEngine! Empty to not use.
 * @default "%1 is cursed by %3%2!"
 *
 * @param Command
 * @text Command Window
 *
 * @param CmdStyle:str
 * @text Style
 * @parent Command
 * @type select
 * @option Text Only
 * @value text
 * @option Icon Only
 * @value icon
 * @option Icon + Text
 * @value iconText
 * @option Automatic
 * @value auto
 * @desc How do you wish to draw commands in the Command Window?
 * @default auto
 *
 * @param CmdTextAlign:str
 * @text Text Align
 * @parent Command
 * @type combo
 * @option left
 * @option center
 * @option right
 * @desc Text alignment for the Command Window.
 * @default center
 *
 * @param CmdIconEquip:num
 * @text Equip Icon
 * @parent Command
 * @desc The icon used for the Equip command.
 * @default 136
 *
 * @param equipCmdDesc:json
 * @text Help Description
 * @parent CmdIconEquip:num
 * @type note
 * @desc Help description used when this command is selected.
 * Text codes allowed.
 * @default "Pick and choose equipment to change."
 *
 * @param CommandAddOptimize:eval
 * @text Add Optimize Command?
 * @parent Command
 * @type boolean
 * @on Add
 * @off Don't
 * @desc Add the "Optimize" command to the Command Window?
 * @default true
 *
 * @param optimizeCmdDesc:json
 * @text Help Description
 * @parent CommandAddOptimize:eval
 * @type note
 * @desc Help description used when this command is selected.
 * Text codes allowed.
 * @default "Equip the strongest available equipment."
 *
 * @param CmdIconOptimize:num
 * @text Optimize Icon
 * @parent CommandAddOptimize:eval
 * @desc The icon used for the Optimize command.
 * @default 137
 *
 * @param CommandAddClear:eval
 * @text Add Clear Command?
 * @parent Command
 * @type boolean
 * @on Add
 * @off Don't
 * @desc Add the "Clear" command to the Command Window?
 * @default true
 *
 * @param clearCmdDesc:json
 * @text Help Description
 * @parent CommandAddClear:eval
 * @type note
 * @desc Help description used when this command is selected.
 * Text codes allowed.
 * @default "Remove all available equipment."
 *
 * @param CmdIconClear:num
 * @text Clear Icon
 * @parent CommandAddClear:eval
 * @desc The icon used for the Clear command.
 * @default 135
 *
 * @param RemoveEquip
 * @text Remove Equip
 *
 * @param RemoveEquipIcon:num
 * @text Icon
 * @parent RemoveEquip
 * @desc Icon used for equipment removal.
 * @default 16
 *
 * @param RemoveEquipText:str
 * @text Text
 * @parent RemoveEquip
 * @desc Text used for equipment removal.
 * @default Remove
 *
 * @param ShiftShortcutKey:eval
 * @text Use SHIFT Shortcut?
 * @parent RemoveEquip
 * @type boolean
 * @on Use
 * @off Don't
 * @desc Add the "Shift" button as a shortcut key to removing items?
 * @default true

 * @param Rulings
 *
 * @param EquipAdjustHpMp:eval
 * @text Equip-Adjust HP/MP
 * @parent Rulings
 * @type boolean
 * @on Adjust
 * @off Don't
 * @desc Adjust HP/MP differences after changing equips with MaxHP/MaxMP values.
 * @default true
 * 
 * @param NonRemoveETypes:arraynum
 * @text Non-Removable Types
 * @parent Rulings
 * @type number[]
 * @min 1
 * @max 100
 * @desc Insert ID's of the Equipment Types that must always have
 * an item equipped and cannot be empty.
 * @default []
 *
 * @param NonOptimizeETypes:arraynum
 * @text Non-Optimized Types
 * @parent Rulings
 * @type number[]
 * @min 1
 * @max 100
 * @desc Insert ID's of the Equipment Types that will be ignored
 * when equipment is being optimized.
 * @default []
 *
 * @param ButtonAssist
 * @text Button Assist Window
 *
 * @param buttonAssistRemove:str
 * @text SHIFT: Remove
 * @parent ButtonAssist
 * @desc Button assist text used for the SHIFT Remove Shortcut.
 * For VisuStella MZ's Core Engine's Button Assist Window.
 * @default Unequip
 * 
 */
/* ----------------------------------------------------------------------------
 * Shop Menu Scene Settings
 * ----------------------------------------------------------------------------
 */
/*~struct~ShopScene:
 *
 * @param General
 *
 * @param EnableLayout:eval
 * @text Use Updated Layout
 * @parent General
 * @type boolean
 * @on Use
 * @off Don't Use
 * @desc Use the Updated Shop Layout provided by this plugin?
 * This will override the Core Engine windows settings.
 * @default true
 *
 * @param LayoutStyle:str
 * @text Layout Style
 * @parent General
 * @type select
 * @option Upper Help, Left Input
 * @value upper/left
 * @option Upper Help, Right Input
 * @value upper/right
 * @option Lower Help, Left Input
 * @value lower/left
 * @option Lower Help, Right Input
 * @value lower/right
 * @desc If using an updated layout, how do you want to style
 * the menu scene layout?
 * @default upper/left
 *
 * @param Switches
 *
 * @param SwitchBuy:num
 * @text Switch: Buy
 * @parent Switches
 * @type switch
 * @desc Buying items in the Shop Scene turns this Switch to ON.
 * Switch reverts to OFF whenever the Shop Scene opens.
 * @default 0
 *
 * @param SwitchSell:num
 * @text Switch: Sell
 * @parent Switches
 * @type switch
 * @desc Selling items in the Shop Scene turns this Switch to ON.
 * Switch reverts to OFF whenever the Shop Scene opens.
 * @default 0
 *
 * @param Command
 * @text Command Window
 *
 * @param CmdHideDisabled:eval
 * @text Hide Unavailable?
 * @parent Command
 * @type boolean
 * @on Hide
 * @off Default
 * @desc Hide all unavailable commands like when a shop is set to Purchase Only?
 * @default true
 *
 * @param CmdStyle:str
 * @text Style
 * @parent Command
 * @type select
 * @option Text Only
 * @value text
 * @option Icon Only
 * @value icon
 * @option Icon + Text
 * @value iconText
 * @option Automatic
 * @value auto
 * @desc How do you wish to draw commands in the Command Window?
 * @default auto
 *
 * @param CmdTextAlign:str
 * @text Text Align
 * @parent Command
 * @type combo
 * @option left
 * @option center
 * @option right
 * @desc Text alignment for the Command Window.
 * @default center
 *
 * @param CmdIconBuy:num
 * @text Buy Icon
 * @parent Command
 * @desc The icon used for the Buy command.
 * @default 208
 *
 * @param CmdIconSell:num
 * @text Sell Icon
 * @parent Command
 * @desc The icon used for the Sell command.
 * @default 314
 *
 * @param CmdIconCancel:num
 * @text Cancel Icon
 * @parent Command
 * @desc The icon used for the Cancel command.
 * @default 82
 *
 * @param CmdCancelRename:str
 * @text Rename "Cancel"
 * @parent Command
 * @desc Rename Cancel to something more logical for the Shop Menu Scene.
 * @default Exit
 *
 * @param Prices
 *
 * @param SellPriceRate:num
 * @text Sell Price Rate
 * @parent Prices
 * @desc The default sell price rate.
 * @default 0.50
 *
 * @param BuyPriceJS:func
 * @text JS: Buy Price
 * @parent Prices
 * @type note
 * @desc Modificatons made to the buy price before finalizing it.
 * @default "// Declare variables\nlet item = arguments[0];\nlet price = arguments[1];\n\n// Return the finalized price\nreturn price;"
 *
 * @param SellPriceJS:func
 * @text JS: Sell Price
 * @parent Prices
 * @type note
 * @desc Modificatons made to the sell price before finalizing it.
 * @default "// Declare variables\nlet item = arguments[0];\nlet price = arguments[1];\n\n// Return the finalized price\nreturn price;"
 * 
 * @param ButtonAssist
 * @text Button Assist Window
 *
 * @param buttonAssistSmallIncrement:str
 * @text Small Increment
 * @parent ButtonAssist
 * @desc Text used for changing amount bought/sold.
 * For VisuStella MZ's Core Engine's Button Assist Window.
 * @default -1/+1
 *
 * @param buttonAssistLargeIncrement:str
 * @text Large Increment
 * @parent ButtonAssist
 * @desc Text used for changing amount bought/sold.
 * For VisuStella MZ's Core Engine's Button Assist Window.
 * @default -10/+10
 *
 */
/* ----------------------------------------------------------------------------
 * Shop Status Window Settings
 * ----------------------------------------------------------------------------
 */
/*~struct~StatusWindow:
 *
 * @param General
 *
 * @param Width:num
 * @text Window Width
 * @parent General
 * @desc The usual width of the status window.
 * @default 352
 *
 * @param ParamChangeFontSize:num
 * @text Parameter Font Size
 * @parent General
 * @desc Font size used for parameter changes.
 * @default 22
 *
 * @param Translucent:num
 * @text Translucent Opacity
 * @parent General
 * @desc Opacity setting used for translucent window objects.
 * @default 64
 *
 * @param DrawBackRect:eval
 * @text Show Back Rectangles?
 * @parent General
 * @type boolean
 * @on Draw
 * @off Don't Draw
 * @desc Show back rectangles of darker colors to display information better?
 * @default true
 *
 * @param BackRectColor:str
 * @text Back Rectangle Color
 * @parent DrawBackRect:eval
 * @desc Use #rrggbb for custom colors or regular numbers
 * for text colors from the Window Skin.
 * @default 19
 *
 * @param EquipData
 * @text Equipment Data
 * 
 * @param EquipDataStyle:str
 * @text Data Style
 * @parent EquipData
 * @type select
 * @option Compare - Compares selected equip to equipped gear
 * @value compare
 * @option Classic - Shows basic parameters of selected equip
 * @value classic
 * @option Double - Shows basic parameters in double columns
 * @value double
 * @desc How do you wish to display equipment data?
 * @default compare
 *
 * @param EquipDataCompare
 * @text Compare Style
 * @parent EquipDataStyle:str
 *
 * @param AlreadyEquipMarker:str
 * @text Already Equipped
 * @parent EquipDataCompare
 * @desc Marker used to show an actor cannot equip an item.
 * @default E
 *
 * @param CannotEquipMarker:str
 * @text Can't Equip
 * @parent EquipDataCompare
 * @desc Marker used to show an actor cannot equip an item.
 * @default -
 *
 * @param NoChangeMarker:str
 * @text No Changes
 * @parent EquipDataCompare
 * @desc Marker used to show no changes have occurred.
 * @default -
 *
 * @param DrawEquipData:func
 * @text JS: Draw Equip Data
 * @parent EquipDataCompare
 * @type note
 * @desc Code used to draw the equipment data for the Shop Status Window.
 * @default "// Set Variables\nconst lineHeight = this.lineHeight();\nconst paramheight = this.gaugeLineHeight() + 8;\nlet x = 0;\nlet y = 0;\nlet width = this.innerWidth;\nlet height = this.innerHeight;\nlet hw = Math.floor(width / 2);\nlet hx = x + width - hw;\n\n// Draw Item Name, Type, and Quantity\nthis.drawItemName(this._item, x + this.itemPadding(), y, width - this.itemPadding() * 2);\nthis.drawItemDarkRect(x, y, width);\ny += lineHeight;\nif (this.drawItemEquipType(x, y, hw)) y += 0;\nif (this.drawItemQuantity(hx, y, hw)) y += lineHeight;\n\n// Draw Parameter Names\nconst params = this.actorParams();\nconst backY = y;\ny = height - (params.length * paramheight) - 4;\nlet paramX = x;\nlet paramWidth = 0;\nlet tableY = y;\nfor (const paramId of params) {\n    paramWidth = Math.max(this.drawParamName(paramId, x + 4, y + 4, width), paramWidth);\n    y += paramheight;\n}\n\n// Draw Actor Data\nconst actorMax = $gameParty.maxBattleMembers();\nconst actorWidth = Math.floor((width - paramWidth) / actorMax);\nparamWidth = width - (actorWidth * actorMax);\nfor (const actor of $gameParty.battleMembers()) {\n    const index = $gameParty.battleMembers().indexOf(actor);\n    const actorX = paramX + paramWidth + (index * actorWidth);\n    this.changePaintOpacity(actor.canEquip(this._item));\n    this.drawActorCharacter(actor, actorX + (actorWidth / 2), tableY);\n    let actorY = tableY;\n\n    // Draw Parameter Changes\n    for (const paramId of params) {\n        const diffY = actorY - ((lineHeight - paramheight) / 2);\n        this.drawActorParamDifference(actor, paramId, actorX, diffY, actorWidth);\n        actorY += paramheight;\n    }\n}\n\n// Draw Back Rectangles\nthis.drawItemDarkRect(paramX, backY, paramWidth, tableY - backY);\nfor (let i = 0; i < actorMax; i++) {\n    const actorX = paramX + paramWidth + (i * actorWidth);\n    this.drawItemDarkRect(actorX, backY, actorWidth, tableY - backY);\n}\nfor (const paramId of params) {\n    this.drawItemDarkRect(paramX, tableY, paramWidth, paramheight);\n    for (let i = 0; i < actorMax; i++) {\n        const actorX = paramX + paramWidth + (i * actorWidth);\n        this.drawItemDarkRect(actorX, tableY, actorWidth, paramheight);\n    }\n    tableY += paramheight;\n}"
 *
 * @param EquipDataClassic
 * @text Classic Style
 * @parent EquipDataStyle:str
 *
 * @param ClassicWeaponParameters:arraystr
 * @text Added Weapon Params
 * @parent EquipDataClassic
 * @type combo[]
 * @option MaxHP
 * @option MaxMP
 * @option ATK
 * @option DEF
 * @option MAT
 * @option MDF
 * @option AGI
 * @option LUK
 * @option HIT
 * @option EVA
 * @option CRI
 * @option CEV
 * @option MEV
 * @option MRF
 * @option CNT
 * @option HRG
 * @option MRG
 * @option TRG
 * @option TGR
 * @option GRD
 * @option REC
 * @option PHA
 * @option MCR
 * @option TCR
 * @option PDR
 * @option MDR
 * @option FDR
 * @option EXR
 * @desc Display these parameters when a weapon is selected.
 * Requires VisuMZ_0_CoreEngine!
 * @default ["HIT"]
 *
 * @param ClassicArmorParameters:arraystr
 * @text Added Armor Params
 * @parent EquipDataClassic
 * @type combo[]
 * @option MaxHP
 * @option MaxMP
 * @option ATK
 * @option DEF
 * @option MAT
 * @option MDF
 * @option AGI
 * @option LUK
 * @option HIT
 * @option EVA
 * @option CRI
 * @option CEV
 * @option MEV
 * @option MRF
 * @option CNT
 * @option HRG
 * @option MRG
 * @option TRG
 * @option TGR
 * @option GRD
 * @option REC
 * @option PHA
 * @option MCR
 * @option TCR
 * @option PDR
 * @option MDR
 * @option FDR
 * @option EXR
 * @desc Display these parameters when an armor is selected.
 * Requires VisuMZ_0_CoreEngine!
 * @default ["EVA"]
 *
 * @param DrawEquipClassicData:func
 * @text JS: Draw Equip Data
 * @parent EquipDataClassic
 * @type note
 * @desc Code used to draw the equipment data for the Shop Status Window.
 * @default "// Set Variables\nconst lineHeight = this.lineHeight();\nlet x = 0;\nlet y = 0;\nlet width = this.innerWidth;\nlet height = this.innerHeight;\nlet hw = Math.floor(width / 2);\nlet hx = x + width - hw;\n\n// Draw Item Name, Type, and Quantity\nthis.drawItemName(this._item, x + this.itemPadding(), y, width - this.itemPadding() * 2);\nthis.drawItemDarkRect(x, y, width);\ny += lineHeight;\nif (this.drawItemEquipType(x, y, hw)) y += 0;\nif (this.drawItemQuantity(hx, y, hw)) y += lineHeight;\n\n// Draw Item Weapon Type or Armor Type\nif (this.drawItemEquipSubType(x, y, width)) y += lineHeight;\n\n// Draw Parameter Values\nconst params = this.actorParams();\nfor (const paramId of params) {\n    if (this.isCustomParameter(paramId)) continue;\n    this.drawActorParamClassic(paramId, x, y, width);\n    y += lineHeight;\n}\n\n// Draw Custom Entries\ny = this.drawItemCustomEntries(x, y, width);\n\n// Fill Rest of the Window\nthis.drawItemDarkRect(x, y, width, height - y);"
 *
 * @param EquipDataDouble
 * @text Double Style
 * @parent EquipDataStyle:str
 *
 * @param DoubleWeaponParameters:arraystr
 * @text Added Weapon Params
 * @parent EquipDataDouble
 * @type combo[]
 * @option MaxHP
 * @option MaxMP
 * @option ATK
 * @option DEF
 * @option MAT
 * @option MDF
 * @option AGI
 * @option LUK
 * @option HIT
 * @option EVA
 * @option CRI
 * @option CEV
 * @option MEV
 * @option MRF
 * @option CNT
 * @option HRG
 * @option MRG
 * @option TRG
 * @option TGR
 * @option GRD
 * @option REC
 * @option PHA
 * @option MCR
 * @option TCR
 * @option PDR
 * @option MDR
 * @option FDR
 * @option EXR
 * @desc Display these parameters when a weapon is selected.
 * Requires VisuMZ_0_CoreEngine!
 * @default ["HIT","CNT"]
 *
 * @param DoubleArmorParameters:arraystr
 * @text Added Armor Params
 * @parent EquipDataDouble
 * @type combo[]
 * @option MaxHP
 * @option MaxMP
 * @option ATK
 * @option DEF
 * @option MAT
 * @option MDF
 * @option AGI
 * @option LUK
 * @option HIT
 * @option EVA
 * @option CRI
 * @option CEV
 * @option MEV
 * @option MRF
 * @option CNT
 * @option HRG
 * @option MRG
 * @option TRG
 * @option TGR
 * @option GRD
 * @option REC
 * @option PHA
 * @option MCR
 * @option TCR
 * @option PDR
 * @option MDR
 * @option FDR
 * @option EXR
 * @desc Display these parameters when an armor is selected.
 * Requires VisuMZ_0_CoreEngine!
 * @default ["EVA","GRD"]
 *
 * @param DrawEquipDoubleData:func
 * @text JS: Draw Equip Data
 * @parent EquipDataDouble
 * @type note
 * @desc Code used to draw the equipment data for the Shop Status Window.
 * @default "// Set Variables\nconst lineHeight = this.lineHeight();\nlet x = 0;\nlet y = 0;\nlet width = this.innerWidth;\nlet height = this.innerHeight;\nlet hw = Math.floor(width / 2);\nlet hx = x + width - hw;\n\n// Draw Item Name, Type, and Quantity\nthis.drawItemName(this._item, x + this.itemPadding(), y, width - this.itemPadding() * 2);\nthis.drawItemDarkRect(x, y, width);\ny += lineHeight;\nif (this.drawItemEquipType(x, y, hw)) y += 0;\nif (this.drawItemQuantity(hx, y, hw)) y += lineHeight;\n\n// Draw Item Weapon Type or Armor Type\nif (this.drawItemEquipSubType(x, y, width)) y += lineHeight;\n\n// Draw Parameter Values\nconst params = this.actorParams();\nfor (const paramId of params) {\n    if (this.isCustomParameter(paramId)) continue;\n    this.drawActorParamClassic(paramId, x, y, hw);\n    if (x === hw) {\n        y += lineHeight;\n        x = 0;\n    } else {\n        x = hw;\n    }\n}\n// Realign\nif (x === hw) {\n    this.drawItemDarkRect(hw, y, hw, lineHeight);\n    y += lineHeight;\n    x = 0;\n}\n\n// Draw Custom Entries\ny = this.drawItemCustomEntries(x, y, width);\n\n// Fill Rest of the Window\nthis.drawItemDarkRect(x, y, width, height - y);"
 *
 * @param EquipDelayMS:num
 * @text Delay MS
 * @parent EquipData
 * @type number
 * @min 1
 * @max 999
 * @desc How many milliseconds (MS) to delay the preview update?
 * This is to prevent lag spikes for equips only.
 * @default 240
 *
 * @param ItemData
 * @text Item Data
 *
 * @param ItemGeneral
 * @parent ItemData
 * @text Data Settings
 *
 * @param MaxIcons:num
 * @text Max State/Buff Icons
 * @parent ItemGeneral
 * @desc Maximum number of icons that can be displayed for Add/Remove States/Buffs.
 * @default 8
 *
 * @param MultiplierStandard:num
 * @text Multiplier Standard
 * @parent ItemGeneral
 * @desc Constant standard to filter out random values when calculating the damage multiplier.
 * @default 1000000
 *
 * @param DrawItemData:func
 * @text JS: Draw Item Data
 * @parent ItemGeneral
 * @type note
 * @desc Code used to draw the item data for the Shop Status Window.
 * @default "const lineHeight = this.lineHeight();\nlet x = 0;\nlet y = 0;\nlet width = this.innerWidth;\nlet height = this.innerHeight;\nlet hw = Math.floor(width / 2);\nlet hx = x + width - hw;\n\n// Draw Item Name and Quantity\nthis.drawItemName(this._item, x + this.itemPadding(), y, width - this.itemPadding() * 2);\nthis.drawItemDarkRect(x, y, width);\ny += lineHeight;\n\n// Draw Main Item Properties\nif (this.drawItemConsumable(x, y, hw)) y += 0;\nif (this.drawItemQuantity(hx, y, hw)) y += lineHeight;\nif (this._item.occasion < 3) {\n    y = this.drawItemDamage(x, y, width);\n    y = this.drawItemEffects(x, y, width);\n}\ny = this.drawItemCustomEntries(x, y, width);\n\n// Draw Remaining Item Properties\nif (this._item.occasion < 3) {\n    if (this.drawItemOccasion(x, y, hw)) y += 0;\n    if (this.drawItemScope(hx, y, hw)) y += lineHeight;\n    if (this.drawItemHitType(x, y, hw)) y += 0;\n    if (this.drawItemSuccessRate(hx, y, hw)) y += lineHeight;\n    if (this.drawItemSpeed(x, y, hw)) y += 0;\n    if (this.drawItemRepeats(hx, y, hw)) y += lineHeight;\n}\n\n// Fill Rest of the Window\nthis.drawItemDarkRect(x, y, width, height - y);"
 *
 * @param Vocabulary
 * @parent ItemData
 *
 * @param LabelConsume:str
 * @text Consumable
 * @parent Vocabulary
 * @desc Vocabulary used for this data entry.
 * @default Consumable
 *
 * @param Consumable:str
 * @text Yes
 * @parent LabelConsume:str
 * @desc Vocabulary used for this data entry.
 * @default ✔
 *
 * @param NotConsumable:str
 * @text No
 * @parent LabelConsume:str
 * @desc Vocabulary used for this data entry.
 * @default ✘
 *
 * @param Occasions
 * @parent Vocabulary
 *
 * @param Occasion0:str
 * @text Always
 * @parent Occasions
 * @desc Vocabulary used for this data entry.
 * @default Anytime Use
 *
 * @param Occasion1:str
 * @text Battle Screen
 * @parent Occasions
 * @desc Vocabulary used for this data entry.
 * @default Battle-Only
 *
 * @param Occasion2:str
 * @text Menu Screen
 * @parent Occasions
 * @desc Vocabulary used for this data entry.
 * @default Field-Only
 *
 * @param Occasion3:str
 * @text Never
 * @parent Occasions
 * @desc Vocabulary used for this data entry.
 * @default -
 *
 * @param Scope
 * @parent Vocabulary
 *
 * @param Scope0:str
 * @text None
 * @parent Scope
 * @desc Vocabulary used for this data entry.
 * @default No Target
 *
 * @param Scope1:str
 * @text 1 Enemy
 * @parent Scope
 * @desc Vocabulary used for this data entry.
 * @default 1 Foe
 *
 * @param Scope2:str
 * @text All Enemies
 * @parent Scope
 * @desc Vocabulary used for this data entry.
 * @default All Foes
 *
 * @param Scope3:str
 * @text 1 Random Enemy
 * @parent Scope
 * @desc Vocabulary used for this data entry.
 * @default Random Foe
 *
 * @param Scope4:str
 * @text 2 Random Enemies
 * @parent Scope
 * @desc Vocabulary used for this data entry.
 * @default 2 Random Foes
 *
 * @param Scope5:str
 * @text 3 Random Enemies
 * @parent Scope
 * @desc Vocabulary used for this data entry.
 * @default 3 Random Foes
 *
 * @param Scope6:str
 * @text 4 Random Enemies
 * @parent Scope
 * @desc Vocabulary used for this data entry.
 * @default 4 Random Foes
 *
 * @param Scope7:str
 * @text 1 Ally
 * @parent Scope
 * @desc Vocabulary used for this data entry.
 * @default 1 Ally
 *
 * @param Scope8:str
 * @text All Allies
 * @parent Scope
 * @desc Vocabulary used for this data entry.
 * @default Alive Allies
 *
 * @param Scope9:str
 * @text 1 Ally (Dead)
 * @parent Scope
 * @desc Vocabulary used for this data entry.
 * @default Dead Ally
 *
 * @param Scope10:str
 * @text All Allies (Dead)
 * @parent Scope
 * @desc Vocabulary used for this data entry.
 * @default Dead Allies
 *
 * @param Scope11:str
 * @text The User
 * @parent Scope
 * @desc Vocabulary used for this data entry.
 * @default User
 *
 * @param Scope12:str
 * @text 1 Ally (DoA)
 * @parent Scope
 * @desc Vocabulary used for this data entry.
 * @default Any Ally
 *
 * @param Scope13:str
 * @text All Allies (DoA)
 * @parent Scope
 * @desc Vocabulary used for this data entry.
 * @default All Allies
 *
 * @param Scope14:str
 * @text Enemies & Allies
 * @parent Scope
 * @desc Vocabulary used for this data entry.
 * @default Everybody
 *
 * @param BattleCore
 * @text Battle Core Support
 * @parent Vocabulary
 *
 * @param ScopeRandomAny:str
 * @text x Random Any
 * @parent BattleCore
 * @desc Vocabulary used for <Target: x Random Any> notetag.
 * @default %1 Random Units
 *
 * @param ScopeRandomEnemies:str
 * @text x Random Enemies
 * @parent BattleCore
 * @desc Vocabulary used for <Target: x Random Enemies> notetag.
 * @default %1 Random Foes
 *
 * @param ScopeRandomAllies:str
 * @text x Random Allies
 * @parent BattleCore
 * @desc Vocabulary used for <Target: x Random Allies> notetag.
 * @default %1 Random Allies
 *
 * @param ScopeAlliesButUser:str
 * @text All Allies But User
 * @parent BattleCore
 * @desc Vocabulary used for <Target: All Allies But User> notetag.
 * @default Other Allies
 *
 * @param ScopeAllyOrEnemy:str
 * @text Ally or Enemy
 * @parent BattleCore
 * @desc Vocabulary used for <Target: Ally or Enemy> notetag.
 * @default Ally/Enemy
 *
 * @param ScopeEnemyOrAlly:str
 * @text Enemy or Ally
 * @parent BattleCore
 * @desc Vocabulary used for <Target: Enemy or Ally> notetag.
 * @default Enemy/Ally
 *
 * @param LabelSpeed:str
 * @text Speed
 * @parent Vocabulary
 * @desc Vocabulary used for this data entry.
 * @default Speed
 *
 * @param Speed2000:str
 * @text >= 2000 Speed
 * @parent LabelSpeed:str
 * @desc Vocabulary used for this data entry.
 * @default Fastest
 *
 * @param Speed1000:str
 * @text >= 1000 Speed
 * @parent LabelSpeed:str
 * @desc Vocabulary used for this data entry.
 * @default Faster
 *
 * @param Speed1:str
 * @text >= 1 Speed
 * @parent LabelSpeed:str
 * @desc Vocabulary used for this data entry.
 * @default Fast
 *
 * @param Speed0:str
 * @text == 0 Speed
 * @parent LabelSpeed:str
 * @desc Vocabulary used for this data entry.
 * @default Normal
 *
 * @param SpeedNeg999:str
 * @text >= -999 Speed
 * @parent LabelSpeed:str
 * @desc Vocabulary used for this data entry.
 * @default Slow
 *
 * @param SpeedNeg1999:str
 * @text >= -1999 Speed
 * @parent LabelSpeed:str
 * @desc Vocabulary used for this data entry.
 * @default Slower
 *
 * @param SpeedNeg2000:str
 * @text <= -2000 Speed
 * @parent LabelSpeed:str
 * @desc Vocabulary used for this data entry.
 * @default Slowest
 *
 * @param LabelSuccessRate:str
 * @text Success Rate
 * @parent Vocabulary
 * @desc Vocabulary used for this data entry.
 * @default Accuracy
 *
 * @param LabelRepeats:str
 * @text Repeats
 * @parent Vocabulary
 * @desc Vocabulary used for this data entry.
 * @default Hits
 *
 * @param LabelHitType:str
 * @text Hit Type
 * @parent Vocabulary
 * @desc Vocabulary used for this data entry.
 * @default Type
 *
 * @param HitType0:str
 * @text Certain Hit
 * @parent LabelHitType:str
 * @desc Vocabulary used for this data entry.
 * @default Neutral
 *
 * @param HitType1:str
 * @text Physical
 * @parent LabelHitType:str
 * @desc Vocabulary used for this data entry.
 * @default Physical
 *
 * @param HitType2:str
 * @text Magical
 * @parent LabelHitType:str
 * @desc Vocabulary used for this data entry.
 * @default Magical
 *
 * @param LabelElement:str
 * @text Element
 * @parent Vocabulary
 * @desc Vocabulary used for this data entry.
 * @default Element
 *
 * @param ElementWeapon:str
 * @text Weapon-Based
 * @parent LabelElement:str
 * @desc Vocabulary used for this data entry.
 * @default \I[97]Weapon
 *
 * @param ElementNone:str
 * @text Nonelement Element
 * @parent LabelElement:str
 * @desc Vocabulary used for this data entry.
 * @default \I[160]No Element
 *
 * @param DamageType
 * @text Damage Type
 * @parent Vocabulary
 *
 * @param DamageType1:str
 * @text HP Damage
 * @parent DamageType
 * @desc Vocabulary used for this data entry. If Visu_1_BattleCore
 * is installed, priority goes to its Damage Style settings.
 * @default %1 Damage Multiplier
 *
 * @param DamageType2:str
 * @text MP Damage
 * @parent DamageType
 * @desc Vocabulary used for this data entry. If Visu_1_BattleCore
 * is installed, priority goes to its Damage Style settings.
 * @default %1 Damage Multiplier
 *
 * @param DamageType3:str
 * @text HP Recovery
 * @parent DamageType
 * @desc Vocabulary used for this data entry. If Visu_1_BattleCore
 * is installed, priority goes to its Damage Style settings.
 * @default %1 Recovery Multiplier
 *
 * @param DamageType4:str
 * @text MP Recovery
 * @parent DamageType
 * @desc Vocabulary used for this data entry. If Visu_1_BattleCore
 * is installed, priority goes to its Damage Style settings.
 * @default %1 Recovery Multiplier
 *
 * @param DamageType5:str
 * @text HP Drain
 * @parent DamageType
 * @desc Vocabulary used for this data entry. If Visu_1_BattleCore
 * is installed, priority goes to its Damage Style settings.
 * @default %1 Drain Multiplier
 *
 * @param DamageType6:str
 * @text MP Drain
 * @parent DamageType
 * @desc Vocabulary used for this data entry. If Visu_1_BattleCore
 * is installed, priority goes to its Damage Style settings.
 * @default %1 Drain Multiplier
 *
 * @param Effects
 * @parent Vocabulary
 *
 * @param LabelRecoverHP:str
 * @text Recover HP
 * @parent Effects
 * @desc Vocabulary used for this data entry.
 * @default %1 Recovery
 *
 * @param LabelRecoverMP:str
 * @text Recover MP
 * @parent Effects
 * @desc Vocabulary used for this data entry.
 * @default %1 Recovery
 *
 * @param LabelRecoverTP:str
 * @text Recover TP
 * @parent Effects
 * @desc Vocabulary used for this data entry.
 * @default %1 Recovery
 *
 * @param LabelSelfGainTP:str
 * @text Self Gain TP
 * @parent Effects
 * @desc Vocabulary used for this data entry.
 * @default User %1
 *
 * @param LabelDamageHP:str
 * @text Damage HP
 * @parent Effects
 * @desc Vocabulary used for this data entry.
 * @default %1 Damage
 *
 * @param LabelDamageMP:str
 * @text Damage MP
 * @parent Effects
 * @desc Vocabulary used for this data entry.
 * @default %1 Damage
 *
 * @param LabelDamageTP:str
 * @text Damage TP
 * @parent Effects
 * @desc Vocabulary used for this data entry.
 * @default %1 Damage
 *
 * @param LabelApply:str
 * @text Add State/Buff
 * @parent Effects
 * @desc Vocabulary used for this data entry.
 * @default Applies
 *
 * @param LabelRemove:str
 * @text Remove State/Buff
 * @parent Effects
 * @desc Vocabulary used for this data entry.
 * @default Removes
 *
 * @param EquipType
 * @parent Vocabulary
 * @text Equip Type
 *
 * @param WeaponType:str
 * @text Weapon Type
 * @parent EquipType
 * @desc Vocabulary used for this data entry.
 * @default Weapon Type
 *
 * @param ArmorType:str
 * @text Armor Type
 * @parent EquipType
 * @desc Vocabulary used for this data entry.
 * @default Armor Type
 *
 * @param NoEquipTypeResult:str
 * @text No Equip Type
 * @parent EquipType
 * @desc Marker used to show an unlisted equip type.
 * @default -
 *
 */
//=============================================================================

function _0x4493(_0x2f8ecc,_0x459332){const _0x280796=_0x2807();return _0x4493=function(_0x44934a,_0x9633e){_0x44934a=_0x44934a-0x1de;let _0xf1ad7a=_0x280796[_0x44934a];return _0xf1ad7a;},_0x4493(_0x2f8ecc,_0x459332);}const _0x4855d9=_0x4493;(function(_0x4005e4,_0x5ebb1f){const _0x5aae2d=_0x4493,_0x4ece00=_0x4005e4();while(!![]){try{const _0x357bfb=-parseInt(_0x5aae2d(0x345))/0x1+parseInt(_0x5aae2d(0x427))/0x2*(parseInt(_0x5aae2d(0x1fc))/0x3)+parseInt(_0x5aae2d(0x55f))/0x4*(parseInt(_0x5aae2d(0x48f))/0x5)+parseInt(_0x5aae2d(0x21a))/0x6*(-parseInt(_0x5aae2d(0x28f))/0x7)+-parseInt(_0x5aae2d(0x550))/0x8*(parseInt(_0x5aae2d(0x3f4))/0x9)+-parseInt(_0x5aae2d(0x324))/0xa*(-parseInt(_0x5aae2d(0x3a5))/0xb)+parseInt(_0x5aae2d(0x2c7))/0xc;if(_0x357bfb===_0x5ebb1f)break;else _0x4ece00['push'](_0x4ece00['shift']());}catch(_0x1c8b38){_0x4ece00['push'](_0x4ece00['shift']());}}}(_0x2807,0xe1d58));var label=_0x4855d9(0x37f),tier=tier||0x0,dependencies=[],pluginData=$plugins['filter'](function(_0x54f7da){const _0x5c760d=_0x4855d9;return _0x54f7da[_0x5c760d(0x457)]&&_0x54f7da[_0x5c760d(0x620)]['includes']('['+label+']');})[0x0];function _0x2807(){const _0x143547=['DrawEquipClassicData','occasion','ShowAllSwitches','deepCopy','getClassRequirements','ItemSceneAdjustItemList','getItemEffectsAddedStatesBuffsText','maxVisibleItems','optimize','isTroopArtifact','ArmorType','MAXMP','onBuyCancel','maxItemAmount','addStateBuffChanges','isKeyItem','ARRAYNUM','drawNewLabelText','onSellCancel','innerWidth','getItemEffectsHpRecoveryText','MaxArmors','removeBuff','\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20let\x20enabled\x20=\x20true;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20const\x20user\x20=\x20this;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20const\x20target\x20=\x20this;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20const\x20a\x20=\x20this;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20const\x20b\x20=\x20this;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20try\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20%1\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x20catch\x20(e)\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20if\x20($gameTemp.isPlaytest())\x20console.log(e);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20return\x20enabled;\x0a\x20\x20\x20\x20\x20\x20\x20\x20','equips','actorParams','commandNameWindowDrawText','ShopScene','categoryStyle','MEV','elements','EFFECT_ADD_DEBUFF','clearEquipments','type','Speed1','_skillIDs','35UXcISe','drawItemName','SpeedNeg1999','hpRate','getItemDamageElementText','forceChangeEquip','REPEAT','hide','onCategoryCancel','atk','ScopeRandomAny','isPressed','purifyCursedEquips','MaxMP','equipHasCustomParams','getItemEffectsRemovedStatesBuffsLabel','drawItemSpeed','allowCommandWindowCursorUp','canEquipArmor','drawItem','×%1','onSlotCancel','iconText','buttonAssistKey3','drawItemRepeats','popScene','_etypeIDs','params','DrawPortraitJS','sellPriceRate','LabelDamageHP','%1%','textLocale','format','_handlers','_weaponIDs','Scene_Shop_buyWindowRect','drawActorCharacter','VisuMZ_1_BattleCore','isEquipItem','getItemRepeatsLabel','boxWidth','drawItemEquipSubType','_tempActorB','getArmorIdWithName','SetupProxyItemGroups','HideAllSwitches','height','getItemDamageAmountTextOriginal','Scene_Shop','isEquipCommandAdded','Game_Actor_artifact','_bypassReleaseUnequippableItemsItemsEquipsCore','\x5cb%1\x5cb','Window_ItemList_makeItemList','Game_Actor_discardEquip','powerUpColor','refreshCursor','AllArmors','getItemEffectsSelfTpGainLabel','EquipDelayMS','goldWindowRectItemsEquipsCore','_customItemInfo','buttonAssistKey2','Style','HitType%1','inBattle','SPEED','Game_BattlerBase_paramPlus_artifact','Window_ShopBuy_price','refreshActor','HIT\x20TYPE','OffsetY','right','FontFace','sell','foreground','lineHeight','getItemsEquipsCoreBackColor2','forceResetEquipSlots','EFFECT_REMOVE_STATE','Scene_Equip_slotWindowRect','create','buttonAssistText2','drawItemEffects','scope','loseItem','adjustItemWidthByStatus','floor','Window_ItemList_maxCols','Settings','AlwaysUsable','MaxItems','Scene_Shop_create','SellPriceRate','armor','createSlotWindow','drawNewLabelIcon','drawEquipData','getItemDamageElementLabel','categoryStyleCheck','makeDeepCopy','refreshItemsEquipsCoreNoMenuImage','commandEquip','isEquipAtypeOk','currencyUnit','removeBattleTestArtifacts','setItemWindow','CmdIconEquip','split','getItemEffectsTpDamageLabel','dataId','isCancelled','colSpacing','defaultItemMax','selfTP','traitObjects','0000','push','down','getItemsEquipsCoreBackColor1','getItemOccasionText','getProxyItem','REMOVED\x20EFFECTS','itemTextAlign','weaponTypes','Speed1000','remove','Text','onBuyOk','playOkSound','gold','armor-%1','hideAdditionalSprites','checkItemConditionsSwitchNotetags','background','Game_Party_initialize','Scene_Item_itemWindowRect','CustomParamNames','process_VisuMZ_ItemsEquipsCore_Notetags','HRG','Window_Selectable_update','Window_ItemList_item','values','level','changeEquipBase','processCursorMoveModernControls','Scene_Equip_createSlotWindow','length','buttonAssistSlotWindowShift','Step1Start','ItemMenuStatusBgType','processCursorMove','CmdHideDisabled','tpGain','setItem','process_VisuMZ_ItemsEquipsCore_EquipSlots','convertInitEquipsToItems','IncludeShopItem','reloadMapIfUpdated','log','processShopCondListingOnSellItem','concat','paramchangeTextColor','isHandled','meetsItemConditions','\x5cI[%1]','AlreadyEquipMarker','getItemEffectsAddedStatesBuffsLabel','_newLabelOpacityUpperLimit','drawItemEquipType','pop','initialize','active','isCommandEnabled','setHp','onCategoryOk','updateMoneyAmount','categoryNameWindowCenter','loadCharacter','HP\x20DAMAGE','ScopeRandomAllies','repeats','find','forceChangeEquipSlots','prepareRefreshItemsEquipsCoreLayout','onTouchSelect','currentExt','fontSizeRatio','OffsetX','ElementWeapon','itemLineRect','?????','14161496CvDyAl','CNT','Consumable','categories','_data','isSceneShop','Scene_Equip_onActorChange','gainItem','itemEnableJS','_calculatingJSParameters','PHA','StatusWindowWidth','processTouchModernControls','_goods','getShopTrackingGoldSell','787900GtlZeW','postCreateSellWindowItemsEquipsCore','paramValueFontSize','drawCustomShopGraphic','Scene_Shop_commandBuy','LabelSpeed','isBattleTest','getItemEffects','_cache','%1-%2','initShopTrackingData','Scene_Shop_onSellCancel','Window_ShopSell_isEnabled','version','MP\x20RECOVERY','Scene_Shop_statusWindowRect','drawItemCost','armors','round','Game_Actor_changeClass','OCCASION','itemAt','weapon-%1','drawUpdatedBeforeParamValue','Window_ItemCategory_setItemWindow','%1\x20is\x20incorrectly\x20placed\x20on\x20the\x20plugin\x20list.\x0aIt\x20is\x20a\x20Tier\x20%2\x20plugin\x20placed\x20over\x20other\x20Tier\x20%3\x20plugins.\x0aPlease\x20reorder\x20the\x20plugin\x20list\x20from\x20smallest\x20to\x20largest\x20tier\x20numbers.','getItemConsumableText','GRD','+%1%','Scene_Shop_goldWindowRect','category','ARMOR','partyArtifacts','currentSymbol','contentsBack','_shopTrackingData','_dummyWindow','MRG','Game_Item_setObject','isDrawItemNumber','getEmptyEquipSlotOfSameEtype','getItemDamageAmountLabel','center','getMatchingInitEquip','_category','createCategoryWindow','sellWindowRect','sort','FadeLimit','makeItemList','isShiftShortcutKeyForRemove','refresh','isToggleSkill','LabelApply','Scene_Shop_helpWindowRect','onTouchCancel','HP\x20RECOVERY','_tempActor','Scope%1','buttonAssistItemListRequirement','consumeItem','English','battleMembers','Step2End','SortBy','BatchShop','canEquipWithOptimize','includes','FDR','hideDisabledCommands','HiddenItemB','helpAreaTop','getItemConsumableLabel','getItemEffectsMpDamageLabel','Scene_Shop_doBuy','cancel','canConsumeItem','IconSet','fillRect','Scene_Equip_statusWindowRect','ScopeAlliesButUser','getItemSpeedText','isClearCommandAdded','slotWindowRect','getItemDamageAmountLabelOriginal','Scene_Item_categoryWindowRect','processDownCursorSpecialCheckModernControls','setValue','Parse_Notetags_Category','uiMenuStyle','drawItemEffectsAddedStatesBuffs','REC','isDualWield','currentClass','map','_goodsCount','clear','allowShiftScrolling','isOpen','actorId','categoryList','cursorPageup','getEtypeIDsCache','Parse_Notetags_EquipSlots','CmdIconSell','possession','NAME','CRI','Actors','_shopStatusMenuAlly','drawUpdatedParamValueDiff','getEtypeIdWithName','bind','itemWindowRect','(+%1)','drawActorParamDifference','MDF','addOptimizeCommand','postCreateCategoryWindowItemsEquipsCore','getInputMultiButtonStrings','value','Weapon\x20Type','ActorChangeEquipSlots','_newLabelOpacity','MultiplierStandard','canShiftRemoveEquipment','addShopTrackingGoldSell','ItemQuantityFontSize','W%1','Game_Party_setupBattleTestItems_artifact','CoreEngine','getItemEffectsHpRecoveryLabel','ShowShopStatus','getInputButtonString','TCR','standardIconWidth','determineBaseSellingPrice','refreshDelay','addLoadListener','user','addSellCommand','code','sortPriority','actor','drawPossession','ElementNone','ShiftShortcutKey','onActorChange','commandSell','drawItemEffectsTpRecovery','commandNameWindowDrawBackground','initNewItemsList','Game_BattlerBase_meetsItemConditions','commandSellItemsEquipsCore','changeClass','getItemEffectsHpDamageLabel','MCR','_categoryWindow','select','cursorRight','TRG','drawEquipDataCompare','Scene_Equip_onSlotOk','isClicked','createStatusWindow','Scene_Shop_commandWindowRect','EquipParams','item-%1','Occasion%1','New','addEquipCommand','fill','Slots','updatedLayoutStyle','call','Window_ShopBuy_item','textColor','getItemRepeatsText','getItemQuantityText','slotWindowRectItemsEquipsCore','PurifyParty','drawCustomShopGraphicLoad','ParamChangeFontSize','paramPlus','limitedPageUpDownSceneCheck','drawRemoveItem','Scene_Equip_commandWindowRect','equipSlots','drawItemEffectsMpDamage','setTempActor','ParseClassNotetags','text','partyArtifactIDs','description','addItemCategories','Window_EquipItem_isEnabled','_bypassProxy','pageup','EquipScene','trim','max','PDR','getShopTrackingGoldBuy','isBottomHelpMode','meetsEquipRequirements','_item','STRUCT','SwitchID','categoryWindowRect','WeaponType','doBuy','callUpdateHelp','createBitmap','Parse_Notetags_Sorting','refreshActorEquipSlotsIfUpdated','isVisuMzLocalizationEnabled','onDatabaseLoaded','meetsClassRequirements','StatusWindow','helpDesc','customEquipParams','shift','isEquipTypeSealed','BackRectColor','Scene_Shop_numberWindowRect','Game_Actor_isEquipChangeOk','CmdTextAlign','tradeItemWithParty','EFFECT_ADD_STATE','paramJS','removeStateBuffChanges','RegExp','processHandling','+%1','traits','1797AYQHag','getClassIdWithName','postCreateItemWindowModernControls','number','opacity','CommandAddOptimize','initNewLabelSprites','TP\x20RECOVERY','constructor','_buyWindow','isLearnedSkill','iconWidth','NonOptimizeETypes','drawItemEffectsHpDamage','onTouchSelectModern','itemHasEquipLimit','isEquipCommandEnabled','drawUpdatedAfterParamValue','ShopListingRegExp','VisuMZ_0_CoreEngine','onTouchSelectModernControls','DrawEquipDoubleData','troopArtifacts','Step1End','getEquipRequirements','mmp','statusWindowRect','activateSellWindow','itemDataFontSize','Game_BattlerBase_canEquip_artifact','4249686lxVzDj','HIT','Scene_Shop_prepare','_sellWindow','CannotEquipMarker','setupBattleTestItems','getItemEffectsRemovedStatesBuffsText','===','isPurifyItemSwapOk','Window_Selectable_refresh','exit','buy','categoryWindowRectItemsEquipsCore','categoryNameWindowDrawText','ELEMENT','prepare','ARRAYSTRUCT','_getEquipRequirements','onTouchOk','buttonAssistOffset3','checkShiftRemoveShortcut','ARRAYJSON','artifacts','maxCols','getMenuImage','sellingPrice','LabelHitType','compare','%1\x20is\x20missing\x20a\x20required\x20plugin.\x0aPlease\x20install\x20%2\x20into\x20the\x20Plugin\x20Manager.','RemoveEquipIcon','addCancelCommand','setHelpWindowItem','atypeId','Scene_Shop_categoryWindowRect','DrawEquipData','MAT','baseSellingPrice','geUpdatedLayoutStatusWidth','MaxIcons','QUANTITY','isTriggered','_list','postCreateSlotWindowItemsEquipsCore','_itemData','_newLabelSprites','anyEmptyEquipSlotsOfSameEtype','activate','isOptimizeEquipOk','min','Scene_Load_reloadMapIfUpdated','List','PurifyActors','addItemCategory','isGoodShown','SortByIDandPriority','getItemEffectsTpRecoveryLabel','QoL','canSortListItemScene','Parse_Notetags_Prices','RegularItems','Armor\x20Type','processShopCondListingOnBuyItem','Scene_Equip_create','toUpperCase','translucentOpacity','NoChangeMarker','drawItemScope','drawCurrencyValue','Game_Actor_changeEquip','statusWindowRectItemsEquipsCore','shouldCommandWindowExist','_commandWindow','_bypassNewLabel','isEnabled','switchProxyItem','_scrollDuration','helpWindowRectItemsEquipsCore','getParamValueClassicCore','ItemQuantityFmt','parse','addState','EXR','isNewItem','needsNewTempActor','processCursorHomeEndTrigger','isCursedItem','onSellOkItemsEquipsCore','setHandler','goldWindowRect','BattleUsable','setText','drawTextEx','drawItemCustomEntryLine','Scene_Shop_onCategoryCancel','setMp','_newItemsList','classic','releaseUnequippableItems','isOptimizeCommandEnabled','ITEMS_EQUIPS_CORE','getShopTrackingItemSell','buyWindowRect','Scene_Equip_onSlotCancel','isItem','drawEquipDataClassic','addClearCommand','setupItemDamageTempActors','test','AllWeapons','updateNewLabelOpacity','weapons','isShiftRemoveShortcutEnabled','isSkill','members','getItemEffectsSelfTpGainText','NotConsumable','commandWindowRect','7QwpWuE','EFFECT_RECOVER_HP','_newLabelOpacityChange','getParamValueClassicNoCore','toLowerCase','paintOpacity','Game_Party_consumeItem','Window_ItemList_drawItem','getItemSpeedLabel','nonRemovableEtypes','BorderRegExp','return\x200','Scene_Shop_createSellWindow','CmdIconOptimize','clearNewItem','EFFECT_RECOVER_MP','previousActor','drawItemCustomEntries','mainAreaTop','mainFontSize','mdf','helpAreaHeight','optKeyItemsNumber','drawItemNumber','DrawFaceJS','update','money','Scene_ItemBase_activateItemWindow','ARRAYEVAL','getWeaponIdWithName','Blacklist','ParseItemNotetags','ItemMenuStatusRect','buttonAssistLargeIncrement','Equip\x20the\x20strongest\x20available\x20equipment.','parameters','getItemSuccessRateText','EFFECT_ADD_BUFF','drawItemActorMenuImage','value1','maxmp','RemoveEquipText','Scene_Equip','changeTextColor','troopArtifactIDs','replace','_itemIDs','_itemWindow','Scene_Shop_onBuyOk','loadPicture','TextAlign','sellWindowRectItemsEquipsCore','processCursorSpecialCheckModernControls','Scene_Shop_activateSellWindow','onSellItem','commandName','4798224mqSDMa','DamageType%1','wtypeId','Scope7','onBuyItem','sellPriceOfItem','icon','damageColor','updateCategoryNameWindow','LabelDamageTP','buyWindowRectItemsEquipsCore','smallParamFontSize','mainAreaBottom','DoubleArmorParameters','consumable','playCancel','getItemSuccessRateLabel','_cache_etypeIDs','equip2','_allowArtifactTraitObjects','Game_Party_numItems','mpRate','<%1:[\x20]([\x5c+\x5c-]\x5cd+)>','SetupArtifactItemIDs','clearNewLabelFromItem','drawActorParamClassic','drawText','isCursorMovable','show','_getClassRequirements','equipAdjustHpMp','CEV','_resetFontColor','setItemDelay','Window_ItemCategory_initialize','name','isPlaytest','onSellOk','isArtifact','flatMP','drawParamsItemsEquipsCore','_actor','Game_Actor_tradeItemWithParty','addCommand','damage','Window_ShopCommand_initialize','Whitelist','paramId','DrawIcons','KeyItems','Scene_Equip_commandEquip','getEtypeIDs','uiInputPosition','getItemEffectsTpRecoveryText','hitIndex','drawItemKeyData','getDamageStyle','fontFace','drawItemEffectsRemovedStatesBuffs','drawItemEffectsTpDamage','Scene_Item','mainAreaHeight','flatHP','process_VisuMZ_ItemsEquipsCore_RegExp','Step2Start','armorTypes','ParseWeaponNotetags','SwitchSell','isRepeated','etypeId','commandWindowRectItemsEquipsCore','weapon','activateItemWindow','_categoryNameWindow','buffIconIndex','drawItemSuccessRate','_numberWindow','JSON','Window_Selectable_initialize','_doubleTouch','isMainMenuCoreMenuImageOptionAvailable','getPrototypeOf','Speed0','Game_Party_gainItem','CmdCancelRename','getItemEffectsTpDamageText','ceil','drawItemQuantity','HideAnySwitches','commandNameWindowCenter','EQUIP_DELAY_MS','changeBuff','ItemScene','64810khyrFe','match','postCreateItemsEquipsCore','value2','HiddenItemA','isEquipChangeOk','getItemDamageAmountTextBattleCore','effects','ConvertParams','random','powerDownColor','isShowNew','setNewItem','updateCommandNameWindow','isSoleWeaponType','LabelRemove','commandBuyItemsEquipsCore','Step3End','getItemDamageAmountText','LabelRecoverTP','makeCommandList','LayoutStyle','maxBattleMembers','Game_Actor_equips_artifacts','getTextColor','isClearCommandEnabled','ATK','Damage\x20Formula\x20Error\x20for\x20%1','clamp','paramBase','EquipDataStyle','MaxHP','_allowArtifactParamBase','275409puEeEX','equipTypes','drawIcon','meetsEquipRequirement','smoothSelect','_commandNameWindow','Parse_Notetags_ParamJS','double','Scene_Battle','_buttonAssistWindow','getNextAvailableEtypeId','drawItemStyleIconText','createCommandWindow','addShopTrackingItem','artifactIDs','USER\x20TP\x20GAIN','createCommandNameWindow','meetsItemConditionsJS','def','getItemDamageAmountLabelBattleCore','Nonconsumable','windowPadding','resetFontSettings','setHelpWindow','doSell','WEAPON','filter','getSkillIdWithName','itemWindowRectItemsEquipsCore','drawItemHitType','Type','object','drawItemStyleIcon','addChild','TP\x20DAMAGE','playCursorSound','Icon','CmdIconClear','Window_ShopBuy_goodsToItem','BuyTurnSwitchOff','_buyWindowLastIndex','paramValueByName','calcWindowHeight','param','Game_Party_gainItem_artifact','changePaintOpacity','fontSize','setCategory','isStackableArtifact','updateHelp','bestEquipItem','EnableLayout','Remove\x20all\x20available\x20equipment.','note','left','LabelConsume','resetShopSwitches','categoryNameWindowDrawBackground','ItemsEquipsCore','isPageChangeRequested','MAXHP','items','hitType','hideNewLabelSprites','Window_ShopBuy_refresh','commandStyle','ARRAYSTR','ParseArmorNotetags','mainFontFace','AllItems','Scene_Equip_helpWindowRect','drawItemDamageAmount','prepareNextScene','splice','drawEquipDataDouble','ScopeRandomEnemies','isProxyItem','getPurifyTransformation','Scene_Shop_sellWindowRect','smoothScrollTo','mhp','mat','Scene_Shop_createCategoryWindow','start','getItemHitTypeText','equip','addInnerChild','isRightInputMode','Scene_Item_create','isHovered','Scene_Boot_onDatabaseLoaded','MANUAL','mainCommandWidth','iconIndex','NoEquipTypeResult','processShiftRemoveShortcut','957JMhUkZ','isClearEquipOk','CONSUMABLE','_scene','Parse_Notetags_EnableJS','LUK','getItemEffectsHpDamageText','equipCmdDesc','getItemScopeText','changeEquip','Game_Actor_forceChangeEquip','keyItem','setShopStatusWindowMode','DrawBackRect','Scene_Shop_buyingPrice','getShopTrackingItem','newLabelEnabled','uiHelpPosition','gaugeBackColor','Param','isOptimizeCommandAdded','A%1','Parse_Notetags_ParamValues','isUseModernControls','auto','middle','cursorPagedown','drawItemDarkRect','VisuMZ_2_WeaponSwapSystem','addShopTrackingItemSell','isCustomParameter','registerCommand','MRF','isPartyArtifact','ParseAllNotetags','EVA','helpDescriptionText','textSizeEx','gainTP','scrollTo','MP\x20DAMAGE','Scene_Shop_onBuyCancel','Game_BattlerBase_param_artifact','prototype','adjustHiddenShownGoods','innerHeight','_armorIDs','SUCCESS\x20RATE','CheckCursedItemMsg','bitmap','equipSlotIndex','indexOf','drawParamName','_classIDs','loadFaceImages','SellTurnSwitchOff','isUseItemsEquipsCoreUpdatedLayout','getColor','updateSmoothScroll','loadSystem','itemPadding','normalColor','systemColor','onBuyCancelItemsEquipsCore','optimizeCmdDesc','setTopRow','Game_BattlerBase_param','isSoleArmorType','LabelSelfGainTP','agi','Window_Selectable_setHelpWindowItem','resetTextColor','_resetFontSize','SpeedNeg999','textWidth','getItemColor','nonOptimizeEtypes','buttonAssistText1','revertGlobalNamespaceVariables','9bVOyqH','drawItemEffectsMpRecovery','commandBuy','isBuyCommandEnabled','ShopMenuStatusStandard','addShopTrackingGoldBuy','DoubleWeaponParameters','ADDED\x20EFFECTS','_helpWindow','proxyItem','LabelDamageMP','SwitchBuy','isArmor','helpWindowRect','Scene_Shop_doSell','getItemEffectsMpRecoveryText','buttonAssistKey1','isWeapon','Window_ItemList_updateHelp','AGI','every','MDR','toggleType','addShopTrackingItemBuy','isSellCommandEnabled','nextActor','Categories','FontSize','getShopTrackingData','deactivate','placeItemNewLabel','SetupProxyItemGroup','getItemHitTypeLabel','buttonAssistCategory','_statusWindow','_forcedSlots','isHoverEnabled','\x5cI[%1]%2','NeverUsable','numberWindowRectItemsEquipsCore','getItemEffectsMpRecoveryLabel','some','meetsShopListingConditions','placeNewLabel','Enable','goodsToItem','ShowAnySwitches','_equips','FUNC','onCategoryCancelItemsEquipsCore','deselect','4462DOMcQa','width','NonRemoveETypes','createItemWindow','index','item','paramPlusItemsEquipsCoreCustomJS','MaxWeapons','numberWindowRect','pagedown','setObject','Window_ShopStatus_setItem','getItemEffectsMpDamageText','prepareNewEquipSlotsOnLoad','Step3Start','playEquip','createCategoryNameWindow','BuyTurnSwitchOn','drawItemData','Parse_Notetags_Batch','Scene_Shop_sellingPrice','blt','getItemIdWithName','Window_ItemList_colSpacing','makeItemData','itypeId','_slotWindow','FadeSpeed','rateMP','sortListItemScene','cursorUp','canEquip','isArray','price','iconHeight','Scene_Shop_onSellOk','Scene_Shop_commandSell','getEquipDataStyle','DEF','#%1','maxItems','numItems','CommandAddClear','versionId','Window_EquipItem_includes','drawItemEffectsSelfTpGain','UNDEFINED!','allMembers','status','setStatusWindow','meetsItemConditionsNotetags','statusWidth','ARRAYFUNC','cursorLeft','Scene_Item_helpWindowRect','contents','DrawItemData','EquipAdjustHpMp','commandStyleCheck','visible','removeState','TGR','_checkEquipRequirements','rateHP','_shopStatusMenuMode','addBuyCommand','updateChangedSlots','Scene_Equip_itemWindowRect'];_0x2807=function(){return _0x143547;};return _0x2807();}VisuMZ[label][_0x4855d9(0x4e9)]=VisuMZ[label]['Settings']||{},VisuMZ[_0x4855d9(0x32c)]=function(_0x219e37,_0x4dfa29){const _0x451193=_0x4855d9;for(const _0x21d606 in _0x4dfa29){if(_0x21d606['match'](/(.*):(.*)/i)){const _0x25d892=String(RegExp['$1']),_0x1fabc6=String(RegExp['$2'])[_0x451193(0x259)]()[_0x451193(0x626)]();let _0x4cc168,_0x5c1f42,_0x56f982;switch(_0x1fabc6){case'NUM':_0x4cc168=_0x4dfa29[_0x21d606]!==''?Number(_0x4dfa29[_0x21d606]):0x0;break;case _0x451193(0x47b):_0x5c1f42=_0x4dfa29[_0x21d606]!==''?JSON[_0x451193(0x269)](_0x4dfa29[_0x21d606]):[],_0x4cc168=_0x5c1f42[_0x451193(0x5bd)](_0x27182f=>Number(_0x27182f));break;case'EVAL':_0x4cc168=_0x4dfa29[_0x21d606]!==''?eval(_0x4dfa29[_0x21d606]):null;break;case _0x451193(0x2ab):_0x5c1f42=_0x4dfa29[_0x21d606]!==''?JSON['parse'](_0x4dfa29[_0x21d606]):[],_0x4cc168=_0x5c1f42[_0x451193(0x5bd)](_0x3ab873=>eval(_0x3ab873));break;case _0x451193(0x314):_0x4cc168=_0x4dfa29[_0x21d606]!==''?JSON[_0x451193(0x269)](_0x4dfa29[_0x21d606]):'';break;case _0x451193(0x22f):_0x5c1f42=_0x4dfa29[_0x21d606]!==''?JSON['parse'](_0x4dfa29[_0x21d606]):[],_0x4cc168=_0x5c1f42[_0x451193(0x5bd)](_0x4482a3=>JSON[_0x451193(0x269)](_0x4482a3));break;case _0x451193(0x424):_0x4cc168=_0x4dfa29[_0x21d606]!==''?new Function(JSON['parse'](_0x4dfa29[_0x21d606])):new Function(_0x451193(0x29a));break;case _0x451193(0x45b):_0x5c1f42=_0x4dfa29[_0x21d606]!==''?JSON[_0x451193(0x269)](_0x4dfa29[_0x21d606]):[],_0x4cc168=_0x5c1f42[_0x451193(0x5bd)](_0x15f1f1=>new Function(JSON[_0x451193(0x269)](_0x15f1f1)));break;case'STR':_0x4cc168=_0x4dfa29[_0x21d606]!==''?String(_0x4dfa29[_0x21d606]):'';break;case _0x451193(0x387):_0x5c1f42=_0x4dfa29[_0x21d606]!==''?JSON[_0x451193(0x269)](_0x4dfa29[_0x21d606]):[],_0x4cc168=_0x5c1f42[_0x451193(0x5bd)](_0x36b79f=>String(_0x36b79f));break;case _0x451193(0x1df):_0x56f982=_0x4dfa29[_0x21d606]!==''?JSON[_0x451193(0x269)](_0x4dfa29[_0x21d606]):{},_0x219e37[_0x25d892]={},VisuMZ[_0x451193(0x32c)](_0x219e37[_0x25d892],_0x56f982);continue;case _0x451193(0x22a):_0x5c1f42=_0x4dfa29[_0x21d606]!==''?JSON['parse'](_0x4dfa29[_0x21d606]):[],_0x4cc168=_0x5c1f42[_0x451193(0x5bd)](_0x522e4c=>VisuMZ[_0x451193(0x32c)]({},JSON['parse'](_0x522e4c)));break;default:continue;}_0x219e37[_0x25d892]=_0x4cc168;}}return _0x219e37;},(_0x17ff02=>{const _0x5da4ab=_0x4855d9,_0x1a8568=_0x17ff02[_0x5da4ab(0x2ea)];for(const _0x5503a9 of dependencies){if(!Imported[_0x5503a9]){alert(_0x5da4ab(0x236)[_0x5da4ab(0x4b0)](_0x1a8568,_0x5503a9)),SceneManager[_0x5da4ab(0x224)]();break;}}const _0x374f6c=_0x17ff02[_0x5da4ab(0x620)];if(_0x374f6c[_0x5da4ab(0x325)](/\[Version[ ](.*?)\]/i)){const _0x52821e=Number(RegExp['$1']);_0x52821e!==VisuMZ[label][_0x5da4ab(0x56c)]&&(alert('%1\x27s\x20version\x20does\x20not\x20match\x20plugin\x27s.\x20Please\x20update\x20it\x20in\x20the\x20Plugin\x20Manager.'[_0x5da4ab(0x4b0)](_0x1a8568,_0x52821e)),SceneManager[_0x5da4ab(0x224)]());}if(_0x374f6c[_0x5da4ab(0x325)](/\[Tier[ ](\d+)\]/i)){const _0x2d0417=Number(RegExp['$1']);_0x2d0417<tier?(alert(_0x5da4ab(0x578)[_0x5da4ab(0x4b0)](_0x1a8568,_0x2d0417,tier)),SceneManager['exit']()):tier=Math[_0x5da4ab(0x627)](_0x2d0417,tier);}VisuMZ[_0x5da4ab(0x32c)](VisuMZ[label][_0x5da4ab(0x4e9)],_0x17ff02[_0x5da4ab(0x2b2)]);})(pluginData),PluginManager[_0x4855d9(0x3c4)](pluginData[_0x4855d9(0x2ea)],_0x4855d9(0x5d9),_0x1f3d8d=>{const _0x2b1792=_0x4855d9;VisuMZ[_0x2b1792(0x32c)](_0x1f3d8d,_0x1f3d8d);const _0x340726=_0x1f3d8d[_0x2b1792(0x5cb)][_0x2b1792(0x5bd)](_0x22735c=>$gameActors[_0x2b1792(0x5ee)](_0x22735c)),_0x142581=_0x1f3d8d[_0x2b1792(0x60b)][_0x2b1792(0x5bd)](_0x228d47=>$dataSystem['equipTypes']['indexOf'](_0x228d47[_0x2b1792(0x626)]()));for(const _0x47be93 of _0x340726){if(!_0x47be93)continue;_0x47be93[_0x2b1792(0x547)](_0x142581);}}),PluginManager[_0x4855d9(0x3c4)](pluginData['name'],'ActorResetEquipSlots',_0x27a146=>{const _0x408cee=_0x4855d9;VisuMZ[_0x408cee(0x32c)](_0x27a146,_0x27a146);const _0x3c0180=_0x27a146[_0x408cee(0x5cb)]['map'](_0x4fb81d=>$gameActors[_0x408cee(0x5ee)](_0x4fb81d));for(const _0x838d14 of _0x3c0180){if(!_0x838d14)continue;_0x838d14[_0x408cee(0x4de)]();}}),PluginManager[_0x4855d9(0x3c4)](pluginData[_0x4855d9(0x2ea)],_0x4855d9(0x24d),_0x1fa7a0=>{const _0x35b09d=_0x4855d9;if($gameParty[_0x35b09d(0x4d1)]())return;VisuMZ[_0x35b09d(0x32c)](_0x1fa7a0,_0x1fa7a0);const _0x8d39dd=_0x1fa7a0['Actors'][_0x35b09d(0x5bd)](_0x9fefc7=>$gameActors[_0x35b09d(0x5ee)](_0x9fefc7));for(const _0x384a5f of _0x8d39dd){if(!_0x384a5f)continue;_0x384a5f[_0x35b09d(0x49b)]();}}),PluginManager['registerCommand'](pluginData[_0x4855d9(0x2ea)],_0x4855d9(0x613),_0x1a1343=>{const _0x2c3625=_0x4855d9;if($gameParty[_0x2c3625(0x4d1)]())return;$gameParty[_0x2c3625(0x49b)]();}),PluginManager['registerCommand'](pluginData['name'],_0x4855d9(0x5a0),_0x555461=>{const _0x37421b=_0x4855d9;VisuMZ[_0x37421b(0x32c)](_0x555461,_0x555461);const _0x3ae9b6=[],_0x3a318c=_0x555461[_0x37421b(0x2ad)]['map'](_0x2ec11c=>_0x2ec11c[_0x37421b(0x259)]()[_0x37421b(0x626)]()),_0x36b91e=_0x555461[_0x37421b(0x2f5)]['map'](_0x22d2e4=>_0x22d2e4[_0x37421b(0x259)]()[_0x37421b(0x626)]()),_0x4fa236=_0x555461['Step1End']>=_0x555461[_0x37421b(0x525)]?_0x555461[_0x37421b(0x525)]:_0x555461[_0x37421b(0x213)],_0x5822c6=_0x555461[_0x37421b(0x213)]>=_0x555461[_0x37421b(0x525)]?_0x555461[_0x37421b(0x213)]:_0x555461[_0x37421b(0x525)],_0x19846a=Array(_0x5822c6-_0x4fa236+0x1)[_0x37421b(0x60a)]()[_0x37421b(0x5bd)]((_0xc8a57c,_0x42dcbc)=>_0x4fa236+_0x42dcbc);for(const _0xda4769 of _0x19846a){const _0x5e6927=$dataItems[_0xda4769];if(!_0x5e6927)continue;if(!VisuMZ[_0x37421b(0x37f)]['IncludeShopItem'](_0x5e6927,_0x3a318c,_0x36b91e))continue;_0x3ae9b6[_0x37421b(0x505)]([0x0,_0xda4769,0x0,_0x5e6927[_0x37421b(0x448)]]);}const _0x15105e=_0x555461[_0x37421b(0x59e)]>=_0x555461[_0x37421b(0x307)]?_0x555461[_0x37421b(0x307)]:_0x555461[_0x37421b(0x59e)],_0x21452c=_0x555461[_0x37421b(0x59e)]>=_0x555461[_0x37421b(0x307)]?_0x555461['Step2End']:_0x555461[_0x37421b(0x307)],_0x2e6ce9=Array(_0x21452c-_0x15105e+0x1)[_0x37421b(0x60a)]()[_0x37421b(0x5bd)]((_0x235bbe,_0x21d1b6)=>_0x15105e+_0x21d1b6);for(const _0x2bcff8 of _0x2e6ce9){const _0x3e1c32=$dataWeapons[_0x2bcff8];if(!_0x3e1c32)continue;if(!VisuMZ[_0x37421b(0x37f)]['IncludeShopItem'](_0x3e1c32,_0x3a318c,_0x36b91e))continue;_0x3ae9b6[_0x37421b(0x505)]([0x1,_0x2bcff8,0x0,_0x3e1c32[_0x37421b(0x448)]]);}const _0x4b2c7b=_0x555461['Step3End']>=_0x555461[_0x37421b(0x435)]?_0x555461['Step3Start']:_0x555461['Step3End'],_0x10f980=_0x555461[_0x37421b(0x335)]>=_0x555461[_0x37421b(0x435)]?_0x555461['Step3End']:_0x555461[_0x37421b(0x435)],_0x7a369d=Array(_0x10f980-_0x4b2c7b+0x1)[_0x37421b(0x60a)]()['map']((_0x2933d9,_0x47f0f0)=>_0x4b2c7b+_0x47f0f0);for(const _0x297018 of _0x7a369d){const _0x2dec52=$dataArmors[_0x297018];if(!_0x2dec52)continue;if(!VisuMZ['ItemsEquipsCore'][_0x37421b(0x52d)](_0x2dec52,_0x3a318c,_0x36b91e))continue;_0x3ae9b6[_0x37421b(0x505)]([0x2,_0x297018,0x0,_0x2dec52[_0x37421b(0x448)]]);}SceneManager[_0x37421b(0x505)](Scene_Shop),SceneManager[_0x37421b(0x38d)](_0x3ae9b6,_0x555461['PurchaseOnly']);}),VisuMZ[_0x4855d9(0x37f)]['IncludeShopItem']=function(_0x594d9b,_0x3517f1,_0x56b182){const _0x4f1205=_0x4855d9;if(_0x594d9b['name'][_0x4f1205(0x626)]()==='')return![];if(_0x594d9b[_0x4f1205(0x2ea)][_0x4f1205(0x325)](/-----/i))return![];const _0x2daff6=_0x594d9b[_0x4f1205(0x553)];if(_0x3517f1[_0x4f1205(0x523)]>0x0)for(const _0x45fc25 of _0x3517f1){if(!_0x45fc25)continue;if(_0x2daff6[_0x4f1205(0x5a2)](_0x45fc25))return![];}if(_0x56b182[_0x4f1205(0x523)]>0x0){for(const _0x55b318 of _0x56b182){if(!_0x55b318)continue;if(_0x2daff6[_0x4f1205(0x5a2)](_0x55b318))return!![];}return![];}return!![];},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x39f)]=Scene_Boot[_0x4855d9(0x3d0)]['onDatabaseLoaded'],Scene_Boot[_0x4855d9(0x3d0)][_0x4855d9(0x1e9)]=function(){const _0x3aeebe=_0x4855d9;this[_0x3aeebe(0x306)](),VisuMZ['ItemsEquipsCore'][_0x3aeebe(0x39f)][_0x3aeebe(0x60d)](this),this[_0x3aeebe(0x51a)](),VisuMZ['ItemsEquipsCore'][_0x3aeebe(0x4bc)](),VisuMZ[_0x3aeebe(0x37f)]['SetupArtifactItemIDs']();},Scene_Boot[_0x4855d9(0x3d0)]['process_VisuMZ_ItemsEquipsCore_RegExp']=function(){const _0xce423d=_0x4855d9;VisuMZ[_0xce423d(0x37f)][_0xce423d(0x1f8)]={},VisuMZ['ItemsEquipsCore']['RegExp'][_0xce423d(0x605)]=[],VisuMZ[_0xce423d(0x37f)][_0xce423d(0x1f8)]['BorderRegExp']=[];const _0x5c186a=[_0xce423d(0x343),_0xce423d(0x49c),_0xce423d(0x33e),_0xce423d(0x44d),_0xce423d(0x23d),_0xce423d(0x5d3),'AGI','LUK'];for(const _0x2537cb of _0x5c186a){const _0x440626=_0xce423d(0x2dd)[_0xce423d(0x4b0)](_0x2537cb);VisuMZ[_0xce423d(0x37f)][_0xce423d(0x1f8)][_0xce423d(0x605)][_0xce423d(0x505)](new RegExp(_0x440626,'i'));const _0xaaeea=_0xce423d(0x4c4)[_0xce423d(0x4b0)](_0x2537cb);VisuMZ[_0xce423d(0x37f)]['RegExp'][_0xce423d(0x299)]['push'](new RegExp(_0xaaeea,'g'));}},Scene_Boot[_0x4855d9(0x3d0)][_0x4855d9(0x51a)]=function(){const _0x2511ce=_0x4855d9;if(VisuMZ[_0x2511ce(0x3c7)])return;this[_0x2511ce(0x52b)]();const _0x140f21=[$dataItems,$dataWeapons,$dataArmors];for(const _0x158683 of _0x140f21){for(const _0x1a9ee4 of _0x158683){if(!_0x1a9ee4)continue;VisuMZ[_0x2511ce(0x37f)][_0x2511ce(0x5b7)](_0x1a9ee4,_0x158683),VisuMZ[_0x2511ce(0x37f)][_0x2511ce(0x254)](_0x1a9ee4,_0x158683),VisuMZ[_0x2511ce(0x37f)][_0x2511ce(0x3bb)](_0x1a9ee4,_0x158683),VisuMZ['ItemsEquipsCore'][_0x2511ce(0x34b)](_0x1a9ee4,_0x158683),VisuMZ[_0x2511ce(0x37f)][_0x2511ce(0x3a9)](_0x1a9ee4,_0x158683);}}},Scene_Boot['prototype'][_0x4855d9(0x52b)]=function(){for(const _0x49cc56 of $dataClasses){if(!_0x49cc56)continue;VisuMZ['ItemsEquipsCore']['Parse_Notetags_EquipSlots'](_0x49cc56);}},VisuMZ['ItemsEquipsCore']['ParseClassNotetags']=VisuMZ['ParseClassNotetags'],VisuMZ[_0x4855d9(0x61d)]=function(_0x29ef30){const _0x40ac76=_0x4855d9;VisuMZ[_0x40ac76(0x37f)][_0x40ac76(0x61d)][_0x40ac76(0x60d)](this,_0x29ef30),VisuMZ[_0x40ac76(0x37f)][_0x40ac76(0x5c6)](_0x29ef30);},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x2ae)]=VisuMZ['ParseItemNotetags'],VisuMZ[_0x4855d9(0x2ae)]=function(_0x16a714){const _0x717b14=_0x4855d9;VisuMZ[_0x717b14(0x37f)][_0x717b14(0x2ae)][_0x717b14(0x60d)](this,_0x16a714),VisuMZ['ItemsEquipsCore'][_0x717b14(0x43a)](_0x16a714,$dataItems);},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x309)]=VisuMZ[_0x4855d9(0x309)],VisuMZ[_0x4855d9(0x309)]=function(_0x65ca01){const _0x1f44bc=_0x4855d9;VisuMZ['ItemsEquipsCore'][_0x1f44bc(0x309)][_0x1f44bc(0x60d)](this,_0x65ca01),VisuMZ[_0x1f44bc(0x37f)][_0x1f44bc(0x43a)](_0x65ca01,$dataWeapons);},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x388)]=VisuMZ['ParseArmorNotetags'],VisuMZ['ParseArmorNotetags']=function(_0x4f3a88){const _0x280320=_0x4855d9;VisuMZ[_0x280320(0x37f)][_0x280320(0x388)][_0x280320(0x60d)](this,_0x4f3a88),VisuMZ[_0x280320(0x37f)][_0x280320(0x43a)](_0x4f3a88,$dataArmors);},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x5c6)]=function(_0x2d57a5){const _0x3ad30f=_0x4855d9;_0x2d57a5['equipSlots']=[];const _0x361dee=$dataSystem[_0x3ad30f(0x346)][_0x3ad30f(0x5bd)](_0x2c8209=>_0x2c8209?_0x2c8209[_0x3ad30f(0x626)]():'');if(!BattleManager[_0x3ad30f(0x565)]()&&_0x2d57a5[_0x3ad30f(0x37a)][_0x3ad30f(0x325)](/<EQUIP SLOTS>\s*([\s\S]*)\s*<\/EQUIP SLOTS>/i)){const _0x196f7a=String(RegExp['$1'])[_0x3ad30f(0x4fc)](/[\r\n]+/);for(const _0x883d66 of _0x196f7a){const _0x50fc0f=_0x361dee[_0x3ad30f(0x3d8)](_0x883d66[_0x3ad30f(0x626)]());if(_0x50fc0f>0x0)_0x2d57a5[_0x3ad30f(0x61a)][_0x3ad30f(0x505)](_0x50fc0f);}}else for(const _0x199af of _0x361dee){const _0x2ae019=_0x361dee[_0x3ad30f(0x3d8)](_0x199af[_0x3ad30f(0x626)]());if(_0x2ae019>0x0)_0x2d57a5['equipSlots'][_0x3ad30f(0x505)](_0x2ae019);}},VisuMZ['ItemsEquipsCore'][_0x4855d9(0x43a)]=function(_0x171276,_0x2aa326){const _0xb1e678=_0x4855d9;VisuMZ[_0xb1e678(0x37f)][_0xb1e678(0x5b7)](_0x171276,_0x2aa326),VisuMZ[_0xb1e678(0x37f)]['Parse_Notetags_Prices'](_0x171276,_0x2aa326),VisuMZ[_0xb1e678(0x37f)]['Parse_Notetags_ParamValues'](_0x171276,_0x2aa326),VisuMZ['ItemsEquipsCore'][_0xb1e678(0x34b)](_0x171276,_0x2aa326),VisuMZ[_0xb1e678(0x37f)][_0xb1e678(0x3a9)](_0x171276,_0x2aa326);},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x5b7)]=function(_0x58915a,_0x42f9d9){const _0x1a865f=_0x4855d9;_0x58915a['categories']=[];const _0x2becf9=_0x58915a['note']||'',_0x21da1c=_0x2becf9[_0x1a865f(0x325)](/<(?:CATEGORY|CATEGORIES):[ ](.*)>/gi);if(_0x21da1c)for(const _0x53f2b7 of _0x21da1c){_0x53f2b7['match'](/<(?:CATEGORY|CATEGORIES):[ ](.*)>/gi);const _0x1c1a74=String(RegExp['$1'])[_0x1a865f(0x259)]()['trim']()[_0x1a865f(0x4fc)](',');for(const _0x4a69c7 of _0x1c1a74){_0x58915a[_0x1a865f(0x553)]['push'](_0x4a69c7[_0x1a865f(0x626)]());}}if(_0x2becf9['match'](/<(?:CATEGORY|CATEGORIES)>\s*([\s\S]*)\s*<\/(?:CATEGORY|CATEGORIES)>/i)){const _0x3aafe5=RegExp['$1'][_0x1a865f(0x4fc)](/[\r\n]+/);for(const _0x51e5bd of _0x3aafe5){_0x58915a[_0x1a865f(0x553)]['push'](_0x51e5bd[_0x1a865f(0x259)]()[_0x1a865f(0x626)]());}}},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x1e6)]=function(_0x20e952,_0x548352){const _0x336df7=_0x4855d9;if(!_0x20e952)return;_0x20e952[_0x336df7(0x5ed)]=0x32;const _0x50fcc5=_0x20e952[_0x336df7(0x37a)]||'';_0x50fcc5[_0x336df7(0x325)](/<(?:|ID )SORT(?:|ING)[ ]PRIORITY:[ ](\d+)>/i)&&(_0x20e952[_0x336df7(0x5ed)]=Number(RegExp['$1']));},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x254)]=function(_0x23e62e,_0x289f0f){const _0x5001f6=_0x4855d9;_0x23e62e[_0x5001f6(0x37a)][_0x5001f6(0x325)](/<PRICE:[ ](\d+)>/i)&&(_0x23e62e[_0x5001f6(0x448)]=Number(RegExp['$1']));},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x3bb)]=function(_0x460e32,_0x4b604b){const _0x185da9=_0x4855d9;if(_0x4b604b===$dataItems)return;for(let _0x724ae9=0x0;_0x724ae9<0x8;_0x724ae9++){const _0x2c993d=VisuMZ[_0x185da9(0x37f)][_0x185da9(0x1f8)][_0x185da9(0x605)][_0x724ae9];_0x460e32[_0x185da9(0x37a)][_0x185da9(0x325)](_0x2c993d)&&(_0x460e32['params'][_0x724ae9]=parseInt(RegExp['$1']));}},VisuMZ['ItemsEquipsCore'][_0x4855d9(0x1f6)]={},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x34b)]=function(_0x3d1764,_0x119e4c){const _0x3882f6=_0x4855d9;if(_0x119e4c===$dataItems)return;if(_0x3d1764['note']['match'](/<JS PARAMETERS>\s*([\s\S]*)\s*<\/JS PARAMETERS>/i)){const _0x40c948=String(RegExp['$1']),_0x547abe=(_0x119e4c===$dataWeapons?_0x3882f6(0x5df):_0x3882f6(0x3ba))['format'](_0x3d1764['id']),_0x568c69='\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20let\x20MaxHP\x20=\x200;\x20let\x20MaxMP\x20=\x200;\x20let\x20ATK\x20=\x200;\x20let\x20DEF\x20=\x200;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20let\x20MAT\x20=\x200;\x20let\x20MDF\x20=\x200;\x20let\x20AGI\x20=\x200;\x20let\x20LUK\x20=\x200;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20const\x20user\x20=\x20this;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20const\x20target\x20=\x20this;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20const\x20a\x20=\x20this;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20const\x20b\x20=\x20this;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20try\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20%1\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x20catch\x20(e)\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20if\x20($gameTemp.isPlaytest())\x20console.log(e);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20return\x20[MaxHP,\x20MaxMP,\x20ATK,\x20DEF,\x20MAT,\x20MDF,\x20AGI,\x20LUK][paramId];\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20'[_0x3882f6(0x4b0)](_0x40c948);for(let _0x884ed6=0x0;_0x884ed6<0x8;_0x884ed6++){if(_0x40c948[_0x3882f6(0x325)](VisuMZ[_0x3882f6(0x37f)][_0x3882f6(0x1f8)][_0x3882f6(0x299)][_0x884ed6])){const _0x413f41=_0x3882f6(0x568)[_0x3882f6(0x4b0)](_0x547abe,_0x884ed6);VisuMZ['ItemsEquipsCore'][_0x3882f6(0x1f6)][_0x413f41]=new Function(_0x3882f6(0x42c),_0x3882f6(0x2f6),_0x568c69);}}}},VisuMZ[_0x4855d9(0x37f)]['itemEnableJS']={},VisuMZ['ItemsEquipsCore']['Parse_Notetags_EnableJS']=function(_0x3b6414,_0x23acac){const _0x13e4ae=_0x4855d9;if(_0x23acac!==$dataItems)return;if(_0x3b6414[_0x13e4ae(0x37a)][_0x13e4ae(0x325)](/<JS ITEM ENABLE>\s*([\s\S]*)\s*<\/JS ITEM ENABLE>/i)){const _0x48ae79=String(RegExp['$1']),_0x315b45=_0x13e4ae(0x482)[_0x13e4ae(0x4b0)](_0x48ae79);VisuMZ[_0x13e4ae(0x37f)][_0x13e4ae(0x558)][_0x3b6414['id']]=new Function(_0x13e4ae(0x42c),_0x315b45);}},DataManager[_0x4855d9(0x47a)]=function(_0x311e8c){const _0x357b8d=_0x4855d9;return this[_0x357b8d(0x281)](_0x311e8c)&&_0x311e8c[_0x357b8d(0x440)]===0x2;},DataManager[_0x4855d9(0x478)]=function(_0xc12ed2){const _0x29cee1=_0x4855d9;if(!_0xc12ed2)return 0x63;else return _0xc12ed2['note'][_0x29cee1(0x325)](/<MAX:[ ](\d+)>/i)?parseInt(RegExp['$1']):this[_0x29cee1(0x501)](_0xc12ed2);},DataManager['defaultItemMax']=function(_0xedbf3a){const _0x35aded=_0x4855d9;if(this[_0x35aded(0x281)](_0xedbf3a))return VisuMZ[_0x35aded(0x37f)][_0x35aded(0x4e9)]['ItemScene'][_0x35aded(0x4eb)];else{if(this[_0x35aded(0x405)](_0xedbf3a))return VisuMZ['ItemsEquipsCore']['Settings']['ItemScene'][_0x35aded(0x42e)];else{if(this['isArmor'](_0xedbf3a))return VisuMZ[_0x35aded(0x37f)][_0x35aded(0x4e9)][_0x35aded(0x323)][_0x35aded(0x480)];}}},DataManager[_0x4855d9(0x1fd)]=function(_0x584651){const _0xa391ca=_0x4855d9;_0x584651=_0x584651[_0xa391ca(0x259)]()[_0xa391ca(0x626)](),this[_0xa391ca(0x3da)]=this[_0xa391ca(0x3da)]||{};if(this[_0xa391ca(0x3da)][_0x584651])return this[_0xa391ca(0x3da)][_0x584651];for(const _0x40b139 of $dataClasses){if(!_0x40b139)continue;let _0x360a55=_0x40b139[_0xa391ca(0x2ea)];_0x360a55=_0x360a55['replace'](/\x1I\[(\d+)\]/gi,''),_0x360a55=_0x360a55['replace'](/\\I\[(\d+)\]/gi,''),this[_0xa391ca(0x3da)][_0x360a55[_0xa391ca(0x259)]()[_0xa391ca(0x626)]()]=_0x40b139['id'];}return this[_0xa391ca(0x3da)][_0x584651]||0x0;},DataManager[_0x4855d9(0x360)]=function(_0xc4ee5b){const _0xc62bad=_0x4855d9;_0xc4ee5b=_0xc4ee5b[_0xc62bad(0x259)]()[_0xc62bad(0x626)](),this[_0xc62bad(0x48e)]=this[_0xc62bad(0x48e)]||{};if(this[_0xc62bad(0x48e)][_0xc4ee5b])return this[_0xc62bad(0x48e)][_0xc4ee5b];for(const _0x203fd9 of $dataSkills){if(!_0x203fd9)continue;this[_0xc62bad(0x48e)][_0x203fd9['name']['toUpperCase']()[_0xc62bad(0x626)]()]=_0x203fd9['id'];}return this[_0xc62bad(0x48e)][_0xc4ee5b]||0x0;},DataManager[_0x4855d9(0x43d)]=function(_0x406d41){const _0x5968c5=_0x4855d9;_0x406d41=_0x406d41[_0x5968c5(0x259)]()[_0x5968c5(0x626)](),this[_0x5968c5(0x2bd)]=this['_itemIDs']||{};if(this['_itemIDs'][_0x406d41])return this[_0x5968c5(0x2bd)][_0x406d41];for(const _0x18a288 of $dataItems){if(!_0x18a288)continue;this[_0x5968c5(0x2bd)][_0x18a288[_0x5968c5(0x2ea)][_0x5968c5(0x259)]()[_0x5968c5(0x626)]()]=_0x18a288['id'];}return this['_itemIDs'][_0x406d41]||0x0;},DataManager[_0x4855d9(0x2ac)]=function(_0x472b04){const _0x45ce4c=_0x4855d9;_0x472b04=_0x472b04[_0x45ce4c(0x259)]()[_0x45ce4c(0x626)](),this['_weaponIDs']=this['_weaponIDs']||{};if(this['_weaponIDs'][_0x472b04])return this['_weaponIDs'][_0x472b04];for(const _0x495b9e of $dataWeapons){if(!_0x495b9e)continue;this[_0x45ce4c(0x4b2)][_0x495b9e['name']['toUpperCase']()[_0x45ce4c(0x626)]()]=_0x495b9e['id'];}return this[_0x45ce4c(0x4b2)][_0x472b04]||0x0;},DataManager[_0x4855d9(0x4bb)]=function(_0x13b45b){const _0x565fb9=_0x4855d9;_0x13b45b=_0x13b45b[_0x565fb9(0x259)]()[_0x565fb9(0x626)](),this['_armorIDs']=this[_0x565fb9(0x3d3)]||{};if(this[_0x565fb9(0x3d3)][_0x13b45b])return this[_0x565fb9(0x3d3)][_0x13b45b];for(const _0x55836f of $dataArmors){if(!_0x55836f)continue;this[_0x565fb9(0x3d3)][_0x55836f[_0x565fb9(0x2ea)][_0x565fb9(0x259)]()[_0x565fb9(0x626)]()]=_0x55836f['id'];}return this[_0x565fb9(0x3d3)][_0x13b45b]||0x0;},DataManager[_0x4855d9(0x5ce)]=function(_0x27a338){const _0x32f7b0=_0x4855d9;_0x27a338=_0x27a338[_0x32f7b0(0x259)]()[_0x32f7b0(0x626)](),this['_etypeIDs']=this[_0x32f7b0(0x4a9)]||{};if(this['_etypeIDs'][_0x27a338])return this[_0x32f7b0(0x4a9)][_0x27a338];for(const _0x11d49b of $dataSystem[_0x32f7b0(0x346)]){this[_0x32f7b0(0x4a9)][_0x11d49b[_0x32f7b0(0x259)]()[_0x32f7b0(0x626)]()]=$dataSystem[_0x32f7b0(0x346)]['indexOf'](_0x11d49b);}return this[_0x32f7b0(0x4a9)][_0x27a338]||0x0;},VisuMZ[_0x4855d9(0x37f)]['SetupProxyItemGroups']=function(){const _0x2ee934=_0x4855d9;VisuMZ[_0x2ee934(0x37f)][_0x2ee934(0x413)]($dataItems),VisuMZ[_0x2ee934(0x37f)]['SetupProxyItemGroup']($dataWeapons),VisuMZ[_0x2ee934(0x37f)][_0x2ee934(0x413)]($dataArmors);},VisuMZ[_0x4855d9(0x37f)]['SetupProxyItemGroup']=function(_0x27e364){const _0x46196c=_0x4855d9;for(const _0x21bfe5 of _0x27e364){if(!_0x21bfe5)continue;if(!DataManager[_0x46196c(0x391)](_0x21bfe5))continue;const _0x2df96c=DataManager[_0x46196c(0x509)](_0x21bfe5),_0x348858=[_0x46196c(0x2ea),'iconIndex','description'];for(const _0x5dcf3c of _0x348858){_0x21bfe5[_0x5dcf3c]=_0x2df96c[_0x5dcf3c];}}},DataManager[_0x4855d9(0x391)]=function(_0xa90961){const _0x36fc46=_0x4855d9;if(!_0xa90961)return![];if(!_0xa90961['note'])return![];return _0xa90961&&_0xa90961['note'][_0x36fc46(0x325)](/<PROXY:[ ](.*)>/i);},DataManager[_0x4855d9(0x509)]=function(_0x10d181){const _0x222cd9=_0x4855d9;return this[_0x222cd9(0x391)](_0x10d181)?this[_0x222cd9(0x264)](_0x10d181)||_0x10d181:_0x10d181;},DataManager[_0x4855d9(0x264)]=function(_0x4e9ad4){const _0x38895b=_0x4855d9;_0x4e9ad4[_0x38895b(0x37a)][_0x38895b(0x325)](/<PROXY:[ ](.*)>/i);const _0xe578b=RegExp['$1'][_0x38895b(0x626)](),_0x5f3f17=/^\d+$/['test'](_0xe578b);if(this[_0x38895b(0x281)](_0x4e9ad4)){const _0x1a78eb=_0x5f3f17?Number(_0xe578b):DataManager['getItemIdWithName'](_0xe578b);return $dataItems[_0x1a78eb]||_0x4e9ad4;}else{if(this[_0x38895b(0x405)](_0x4e9ad4)){const _0x1e965a=_0x5f3f17?Number(_0xe578b):DataManager[_0x38895b(0x2ac)](_0xe578b);return $dataWeapons[_0x1e965a]||_0x4e9ad4;}else{if(this[_0x38895b(0x400)](_0x4e9ad4)){const _0x2961ae=_0x5f3f17?Number(_0xe578b):DataManager[_0x38895b(0x4bb)](_0xe578b);return $dataArmors[_0x2961ae]||_0x4e9ad4;}}}return _0x4e9ad4;},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x51d)]=Window_ItemList[_0x4855d9(0x3d0)]['item'],Window_ItemList[_0x4855d9(0x3d0)]['item']=function(){const _0x519c59=_0x4855d9;if($gameTemp[_0x519c59(0x623)])return VisuMZ[_0x519c59(0x37f)]['Window_ItemList_item'][_0x519c59(0x60d)](this);return DataManager['getProxyItem'](VisuMZ[_0x519c59(0x37f)][_0x519c59(0x51d)][_0x519c59(0x60d)](this));},Window_ItemList[_0x4855d9(0x3d0)]['proxyItem']=function(){const _0xa328a5=_0x4855d9;return VisuMZ['ItemsEquipsCore'][_0xa328a5(0x51d)][_0xa328a5(0x60d)](this);},VisuMZ['ItemsEquipsCore'][_0x4855d9(0x60e)]=Window_ShopBuy[_0x4855d9(0x3d0)][_0x4855d9(0x42c)],Window_ShopBuy[_0x4855d9(0x3d0)][_0x4855d9(0x42c)]=function(){const _0x16c67e=_0x4855d9;if($gameTemp[_0x16c67e(0x623)])return VisuMZ['ItemsEquipsCore'][_0x16c67e(0x60e)][_0x16c67e(0x60d)](this);return DataManager['getProxyItem'](VisuMZ['ItemsEquipsCore'][_0x16c67e(0x60e)][_0x16c67e(0x60d)](this));},Window_ShopBuy['prototype'][_0x4855d9(0x3fd)]=function(){const _0xdaf618=_0x4855d9;return VisuMZ[_0xdaf618(0x37f)][_0xdaf618(0x60e)][_0xdaf618(0x60d)](this);},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x585)]=Game_Item['prototype'][_0x4855d9(0x431)],Game_Item[_0x4855d9(0x3d0)]['setObject']=function(_0x4e3fe6){const _0x3590bd=_0x4855d9;if(DataManager['isProxyItem'](_0x4e3fe6))return;VisuMZ[_0x3590bd(0x37f)][_0x3590bd(0x585)][_0x3590bd(0x60d)](this,_0x4e3fe6);},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x2de)]=function(){const _0x5ad5ab=_0x4855d9;this['artifactIDs']={'partyArtifactIDs':[],'troopArtifactIDs':[]};for(const _0x3c5f71 of $dataArmors){if(!_0x3c5f71)continue;if(!DataManager[_0x5ad5ab(0x2ed)](_0x3c5f71))continue;DataManager[_0x5ad5ab(0x3c6)](_0x3c5f71)&&this[_0x5ad5ab(0x353)]['partyArtifactIDs']['push'](_0x3c5f71['id']),DataManager[_0x5ad5ab(0x474)](_0x3c5f71)&&this['artifactIDs'][_0x5ad5ab(0x2bb)][_0x5ad5ab(0x505)](_0x3c5f71['id']);}},DataManager['isArtifact']=function(_0x6537e6){const _0x23da2c=_0x4855d9;if(!this[_0x23da2c(0x400)](_0x6537e6))return![];const _0x434983=_0x6537e6['note'];if(!_0x434983)return![];if(_0x434983[_0x23da2c(0x325)](/<(?:PARTY|ALLY) (?:ARTIFACT|RELIC)>/i))return!![];if(_0x434983[_0x23da2c(0x325)](/<(?:STACKABLE|STACK) (?:PARTY|ALLY) (?:ARTIFACT|RELIC)>/i))return!![];if(_0x434983[_0x23da2c(0x325)](/<(?:TROOP|FOE) (?:ARTIFACT|RELIC)>/i))return!![];if(_0x434983[_0x23da2c(0x325)](/<(?:STACKABLE|STACK) (?:TROOP|FOE) (?:ARTIFACT|RELIC)>/i))return!![];return![];},DataManager[_0x4855d9(0x375)]=function(_0x3118b0){const _0x5f1948=_0x4855d9;if(!this[_0x5f1948(0x2ed)](_0x3118b0))return![];const _0x4ddcc8=_0x3118b0[_0x5f1948(0x37a)];if(!_0x4ddcc8)return![];if(_0x4ddcc8[_0x5f1948(0x325)](/<(?:STACKABLE|STACK) (?:PARTY|ALLY) (?:ARTIFACT|RELIC)>/i))return!![];if(_0x4ddcc8[_0x5f1948(0x325)](/<(?:STACKABLE|STACK) (?:TROOP|FOE) (?:ARTIFACT|RELIC)>/i))return!![];return![];},DataManager['isPartyArtifact']=function(_0x9fc615){const _0x48e87f=_0x4855d9;if(!this['isArtifact'](_0x9fc615))return![];const _0xeb6966=_0x9fc615['note'];if(!_0xeb6966)return![];if(_0xeb6966[_0x48e87f(0x325)](/<(?:PARTY|ALLY) (?:ARTIFACT|RELIC)>/i))return!![];if(_0xeb6966[_0x48e87f(0x325)](/<(?:STACKABLE|STACK) (?:PARTY|ALLY) (?:ARTIFACT|RELIC)>/i))return!![];return![];},DataManager[_0x4855d9(0x474)]=function(_0x90c584){const _0x9a1be3=_0x4855d9;if(!this['isArtifact'](_0x90c584))return![];const _0x125e72=_0x90c584[_0x9a1be3(0x37a)];if(!_0x125e72)return![];if(_0x125e72[_0x9a1be3(0x325)](/<(?:TROOP|FOE) (?:ARTIFACT|RELIC)>/i))return!![];if(_0x125e72[_0x9a1be3(0x325)](/<(?:STACKABLE|STACK) (?:TROOP|FOE) (?:ARTIFACT|RELIC)>/i))return!![];return![];},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x219)]=Game_BattlerBase[_0x4855d9(0x3d0)]['canEquip'],Game_BattlerBase[_0x4855d9(0x3d0)][_0x4855d9(0x446)]=function(_0x23bb1c){const _0x51134d=_0x4855d9;if(DataManager[_0x51134d(0x2ed)](_0x23bb1c))return![];if(!DataManager[_0x51134d(0x1ea)](this,_0x23bb1c))return![];if(!DataManager['meetsEquipRequirements'](this,_0x23bb1c))return![];return VisuMZ[_0x51134d(0x37f)][_0x51134d(0x219)][_0x51134d(0x60d)](this,_0x23bb1c);},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x3cf)]=Game_BattlerBase[_0x4855d9(0x3d0)][_0x4855d9(0x370)],Game_BattlerBase[_0x4855d9(0x3d0)][_0x4855d9(0x370)]=function(_0x3d0996){const _0xcfcb5f=_0x4855d9;this[_0xcfcb5f(0x344)]=!![];const _0x28aaa9=VisuMZ[_0xcfcb5f(0x37f)][_0xcfcb5f(0x3cf)]['call'](this,_0x3d0996);return this[_0xcfcb5f(0x344)]=undefined,_0x28aaa9;},VisuMZ['ItemsEquipsCore'][_0x4855d9(0x4c2)]=Game_Actor[_0x4855d9(0x3d0)][_0x4855d9(0x503)],Game_Actor['prototype']['traitObjects']=function(){const _0x7a6e9b=_0x4855d9;this[_0x7a6e9b(0x2da)]=!![];const _0x2bbab=VisuMZ[_0x7a6e9b(0x37f)][_0x7a6e9b(0x4c2)][_0x7a6e9b(0x60d)](this);return this[_0x7a6e9b(0x2da)]=undefined,_0x2bbab;},VisuMZ[_0x4855d9(0x37f)]['Game_Actor_equips_artifacts']=Game_Actor[_0x4855d9(0x3d0)]['equips'],Game_Actor['prototype'][_0x4855d9(0x483)]=function(){const _0x2ced21=_0x4855d9,_0x303228=VisuMZ['ItemsEquipsCore'][_0x2ced21(0x33b)][_0x2ced21(0x60d)](this);if(this[_0x2ced21(0x2da)]||this[_0x2ced21(0x344)]){const _0x4d4b69=_0x303228[_0x2ced21(0x531)]($gameParty[_0x2ced21(0x57f)]());return _0x4d4b69;}else return _0x303228;},VisuMZ['ItemsEquipsCore'][_0x4855d9(0x4d3)]=Game_BattlerBase[_0x4855d9(0x3d0)][_0x4855d9(0x616)],Game_BattlerBase[_0x4855d9(0x3d0)]['paramPlus']=function(_0x54b268){const _0x14061=_0x4855d9;let _0x174422=VisuMZ[_0x14061(0x37f)][_0x14061(0x4d3)][_0x14061(0x60d)](this,_0x54b268);if(this[_0x14061(0x204)]===Game_Enemy)for(const _0x21f022 of $gameParty['troopArtifacts']()){if(_0x21f022)_0x174422+=_0x21f022[_0x14061(0x4aa)][_0x54b268];}return _0x174422;},VisuMZ[_0x4855d9(0x37f)]['Game_Enemy_traitObjects_artifact']=Game_Enemy[_0x4855d9(0x3d0)][_0x4855d9(0x503)],Game_Enemy[_0x4855d9(0x3d0)][_0x4855d9(0x503)]=function(){const _0x1a244f=_0x4855d9;let _0x399f9b=VisuMZ[_0x1a244f(0x37f)]['Game_Enemy_traitObjects_artifact'][_0x1a244f(0x60d)](this);return _0x399f9b[_0x1a244f(0x531)]($gameParty[_0x1a244f(0x212)]());},VisuMZ['ItemsEquipsCore'][_0x4855d9(0x371)]=Game_Party[_0x4855d9(0x3d0)]['gainItem'],Game_Party[_0x4855d9(0x3d0)][_0x4855d9(0x557)]=function(_0x2a3908,_0x36d83f,_0x51e023){const _0x41e22f=_0x4855d9;VisuMZ['ItemsEquipsCore']['Game_Party_gainItem_artifact'][_0x41e22f(0x60d)](this,_0x2a3908,_0x36d83f,_0x51e023);if(DataManager[_0x41e22f(0x2ed)](_0x2a3908)){let _0x1328b6=$gameParty[_0x41e22f(0x456)]();if($gameParty[_0x41e22f(0x4d1)]())_0x1328b6=_0x1328b6[_0x41e22f(0x531)]($gameTroop[_0x41e22f(0x28b)]());for(const _0x335444 of _0x1328b6){if(!_0x335444)continue;_0x335444[_0x41e22f(0x567)]={};}}},Game_Party[_0x4855d9(0x3d0)][_0x4855d9(0x57f)]=function(){const _0x2ec080=_0x4855d9;let _0x5b1b64=[];const _0x3755bc=VisuMZ['ItemsEquipsCore'][_0x2ec080(0x353)][_0x2ec080(0x61f)];if(_0x3755bc)for(const _0x4237c1 of _0x3755bc){const _0x3c591c=$dataArmors[_0x4237c1];if(!_0x3c591c)continue;if(!this['hasItem'](_0x3c591c))continue;let _0x1911cd=0x1;if(DataManager[_0x2ec080(0x375)](_0x3c591c))_0x1911cd=this[_0x2ec080(0x450)](_0x3c591c);while(_0x1911cd--)_0x5b1b64['push'](_0x3c591c);}return _0x5b1b64;},Game_Party[_0x4855d9(0x3d0)][_0x4855d9(0x212)]=function(){const _0x47b4d6=_0x4855d9;let _0x1785e5=[];const _0x13ea52=VisuMZ['ItemsEquipsCore']['artifactIDs']['troopArtifactIDs'];if(_0x13ea52)for(const _0x368864 of _0x13ea52){const _0x103107=$dataArmors[_0x368864];if(!_0x103107)continue;if(!this['hasItem'](_0x103107))continue;let _0x4a0882=0x1;if(DataManager['isStackableArtifact'](_0x103107))_0x4a0882=this[_0x47b4d6(0x450)](_0x103107);while(_0x4a0882--)_0x1785e5[_0x47b4d6(0x505)](_0x103107);}return _0x1785e5;},Game_Party['prototype'][_0x4855d9(0x230)]=function(){const _0x176442=_0x4855d9;return this[_0x176442(0x57f)]()[_0x176442(0x531)](this['troopArtifacts']());},VisuMZ['ItemsEquipsCore'][_0x4855d9(0x5e0)]=Game_Party[_0x4855d9(0x3d0)][_0x4855d9(0x21f)],Game_Party[_0x4855d9(0x3d0)]['setupBattleTestItems']=function(){const _0x4c9065=_0x4855d9;VisuMZ['ItemsEquipsCore']['Game_Party_setupBattleTestItems_artifact'][_0x4c9065(0x60d)](this),this[_0x4c9065(0x4f9)]();},Game_Party['prototype'][_0x4855d9(0x4f9)]=function(){const _0x4ab483=_0x4855d9,_0x281ac7=$gameParty[_0x4ab483(0x570)]()['filter'](_0x3b5ce9=>DataManager[_0x4ab483(0x2ed)](_0x3b5ce9));for(const _0x38954a of _0x281ac7){const _0x48c01c=this['numItems'](_0x38954a);if(_0x48c01c)this[_0x4ab483(0x4e5)](_0x38954a,_0x48c01c);}},DataManager[_0x4855d9(0x1ea)]=function(_0x14f07b,_0x5e9124){const _0xd7dd80=_0x4855d9;if(this[_0xd7dd80(0x281)](_0x5e9124))return![];if(!_0x14f07b)return![];if($gameTemp[_0xd7dd80(0x465)])return!![];if(BattleManager[_0xd7dd80(0x565)]())return!![];const _0x23ccfd=this['getClassRequirements'](_0x5e9124);if(_0x23ccfd['length']<=0x0)return!![];return _0x23ccfd[_0xd7dd80(0x5a2)](_0x14f07b[_0xd7dd80(0x5bc)]()['id']);},DataManager[_0x4855d9(0x46f)]=function(_0x123d9c){const _0x529311=_0x4855d9;if(!_0x123d9c)return[];this[_0x529311(0x2e4)]=this[_0x529311(0x2e4)]||{};const _0x1a0d84=_0x529311(0x568)[_0x529311(0x4b0)](this['isWeapon'](_0x123d9c)?_0x529311(0x35e):_0x529311(0x57e),_0x123d9c['id']);if(this[_0x529311(0x2e4)][_0x1a0d84]!==undefined)return this[_0x529311(0x2e4)][_0x1a0d84];let _0x394810=[];const _0x318357=_0x123d9c[_0x529311(0x37a)]||'';if(_0x318357[_0x529311(0x325)](/<EQUIP FOR CLASS(?:|ES) ONLY:[ ](.*)>/i)){const _0xc3ca23=String(RegExp['$1'])[_0x529311(0x4fc)](',')[_0x529311(0x5bd)](_0x391bfc=>_0x391bfc['trim']());for(const _0x3a0020 of _0xc3ca23){const _0x3822e3=/^\d+$/[_0x529311(0x285)](_0x3a0020);_0x3822e3?_0x394810['push'](Number(_0x3a0020)):_0x394810[_0x529311(0x505)](DataManager[_0x529311(0x1fd)](_0x3a0020));}}return this[_0x529311(0x2e4)][_0x1a0d84]=_0x394810,this[_0x529311(0x2e4)][_0x1a0d84];},DataManager[_0x4855d9(0x62b)]=function(_0x55a10f,_0x4c8144){const _0x29e07c=_0x4855d9;if(this[_0x29e07c(0x281)](_0x4c8144))return![];if(!_0x55a10f)return![];if($gameTemp[_0x29e07c(0x465)])return!![];if(BattleManager[_0x29e07c(0x565)]())return!![];const _0x53da99=this[_0x29e07c(0x214)](_0x4c8144);for(const _0x5a4b64 of _0x53da99){if(!this[_0x29e07c(0x348)](_0x55a10f,_0x5a4b64))return![];}return!![];},DataManager[_0x4855d9(0x214)]=function(_0x4f83c8){const _0x50cc1d=_0x4855d9;if(!_0x4f83c8)return[];this[_0x50cc1d(0x22b)]=this['_getEquipRequirements']||{};const _0x34a450=_0x50cc1d(0x568)[_0x50cc1d(0x4b0)](this['isWeapon'](_0x4f83c8)?_0x50cc1d(0x35e):_0x50cc1d(0x57e),_0x4f83c8['id']);if(this[_0x50cc1d(0x22b)][_0x34a450]!==undefined)return this['_getEquipRequirements'][_0x34a450];let _0x221c7d=[];const _0x10fd5a=_0x4f83c8['note']||'';return _0x10fd5a['match'](/<EQUIP(?:|MENT)[ ]REQUIREMENT(?:|S)>\s*([\s\S]*)\s*<\/EQUIP(?:|MENT)[ ]REQUIREMENT(?:|S)>/i)&&(_0x221c7d=String(RegExp['$1'])[_0x50cc1d(0x4fc)](/[\r\n]+/)),this[_0x50cc1d(0x22b)][_0x34a450]=_0x221c7d,this['_getEquipRequirements'][_0x34a450];},DataManager[_0x4855d9(0x348)]=function(_0x5d083b,_0x1096e2){const _0x5c42f3=_0x4855d9;if(_0x1096e2['match'](/(?:LEVEL|LV|LVL)[ ](>|>=|===|<=|<)[ ](\d+)/i)){const _0x6fcbaa=String(RegExp['$1'])[_0x5c42f3(0x626)](),_0x68cf96=Number(RegExp['$2']);switch(_0x6fcbaa){case'>':return _0x5d083b['level']>_0x68cf96;case'>=':return _0x5d083b['level']>=_0x68cf96;case'===':return _0x5d083b[_0x5c42f3(0x51f)]===_0x68cf96;case'<=':return _0x5d083b['level']<=_0x68cf96;case'<':return _0x5d083b[_0x5c42f3(0x51f)]<_0x68cf96;}return![];}if(_0x1096e2['match'](/(MAXHP|MAXMP|MHP|MMP)[ ](>|>=|===|<=|<)[ ](\d+)/i)){const _0x22c5cd=String(RegExp['$1'])[_0x5c42f3(0x293)]()[_0x5c42f3(0x626)](),_0x5ad10e=String(RegExp['$2'])[_0x5c42f3(0x626)](),_0x3ebfbd=Number(RegExp['$3']);let _0xe6d137=0x0;if([_0x5c42f3(0x2b7),_0x5c42f3(0x215)][_0x5c42f3(0x5a2)](_0x22c5cd))_0xe6d137=0x1;const _0x186e54=_0x5d083b['_paramPlus'][_0xe6d137]||0x0;switch(_0x5ad10e){case'>':return _0x5d083b['paramBase'](_0xe6d137)+_0x186e54>_0x3ebfbd;case'>=':return _0x5d083b[_0x5c42f3(0x341)](_0xe6d137)+_0x186e54>=_0x3ebfbd;case'===':return _0x5d083b[_0x5c42f3(0x341)](_0xe6d137)+_0x186e54===_0x3ebfbd;case'<=':return _0x5d083b[_0x5c42f3(0x341)](_0xe6d137)+_0x186e54<=_0x3ebfbd;case'<':return _0x5d083b[_0x5c42f3(0x341)](_0xe6d137)+_0x186e54<_0x3ebfbd;}return![];}if(_0x1096e2[_0x5c42f3(0x325)](/(ATK|DEF|MAT|MDF|AGI|LUK)[ ](>|>=|===|<=|<)[ ](\d+)/i)){const _0x119d62=String(RegExp['$1'])['toLowerCase']()[_0x5c42f3(0x626)](),_0x158f06=String(RegExp['$2'])[_0x5c42f3(0x626)](),_0x48d5c0=Number(RegExp['$3']),_0x33e852=['atk',_0x5c42f3(0x357),_0x5c42f3(0x396),_0x5c42f3(0x2a3),_0x5c42f3(0x3ea),'luk'];let _0x2baef8=_0x33e852[_0x5c42f3(0x3d8)](_0x119d62)+0x2;if(_0x2baef8<0x2)return![];const _0x2b5390=_0x5d083b['_paramPlus'][_0x2baef8]||0x0;switch(_0x158f06){case'>':return _0x5d083b[_0x5c42f3(0x341)](_0x2baef8)+_0x2b5390>_0x48d5c0;case'>=':return _0x5d083b[_0x5c42f3(0x341)](_0x2baef8)+_0x2b5390>=_0x48d5c0;case _0x5c42f3(0x221):return _0x5d083b['paramBase'](_0x2baef8)+_0x2b5390===_0x48d5c0;case'<=':return _0x5d083b['paramBase'](_0x2baef8)+_0x2b5390<=_0x48d5c0;case'<':return _0x5d083b[_0x5c42f3(0x341)](_0x2baef8)+_0x2b5390<_0x48d5c0;}return![];}if(_0x1096e2['match'](/LEARNED SKILL:[ ](\d+)/i)){const _0x2c8a7e=Number(RegExp['$1']);return _0x5d083b[_0x5c42f3(0x206)](_0x2c8a7e);}else{if(_0x1096e2[_0x5c42f3(0x325)](/LEARNED SKILL:[ ](.*)/i)){const _0x2224e5=String(RegExp['$1']),_0x33a456=this[_0x5c42f3(0x360)](_0x2224e5);return _0x5d083b[_0x5c42f3(0x206)](_0x33a456);}}if(_0x1096e2[_0x5c42f3(0x325)](/SWITCH:[ ](\d+)/i)){const _0x4ba389=Number(RegExp['$1']);return $gameSwitches[_0x5c42f3(0x5d7)](_0x4ba389);}return!![];},DataManager[_0x4855d9(0x2fa)]=function(_0x579d5e){const _0x409a48=_0x4855d9;return this[_0x409a48(0x400)](_0x579d5e)?this[_0x409a48(0x5c5)](_0x579d5e):[_0x579d5e['etypeId']||0x0];},DataManager['getEtypeIDsCache']=function(_0x4e9532){const _0x5f1645=_0x4855d9;this[_0x5f1645(0x2d8)]=this['_cache_etypeIDs']||{};if(this[_0x5f1645(0x2d8)][_0x4e9532['id']]!==undefined)return this['_cache_etypeIDs'][_0x4e9532['id']];this[_0x5f1645(0x2d8)][_0x4e9532['id']]=[_0x4e9532[_0x5f1645(0x30c)]||0x0];const _0xf772ac=_0x4e9532['note']||'';if(_0xf772ac['match'](/<ADDED ETYPE(?:|S):[ ](.*)>/i)){const _0x13b0bf=String(RegExp['$1'])['split'](',')[_0x5f1645(0x5bd)](_0x4d38c0=>_0x4d38c0[_0x5f1645(0x626)]());for(const _0x46208f of _0x13b0bf){const _0x36dff8=/^\d+$/[_0x5f1645(0x285)](_0x46208f);let _0x10914c=0x0;_0x36dff8?_0x10914c=Number(_0x46208f):_0x10914c=this[_0x5f1645(0x5ce)](_0x46208f),_0x10914c>0x1&&this[_0x5f1645(0x2d8)][_0x4e9532['id']][_0x5f1645(0x505)](_0x10914c);}}return this[_0x5f1645(0x2d8)][_0x4e9532['id']];},Game_BattlerBase[_0x4855d9(0x3d0)][_0x4855d9(0x4a1)]=function(_0x502e9e){const _0x5aa4e8=_0x4855d9;return this[_0x5aa4e8(0x4f7)](_0x502e9e[_0x5aa4e8(0x23a)])&&!this['isEquipTypeSealed'](_0x502e9e['etypeId'])&&DataManager[_0x5aa4e8(0x2fa)](_0x502e9e)[_0x5aa4e8(0x408)](_0x1e0dd6=>!this[_0x5aa4e8(0x1ef)](_0x1e0dd6));},DataManager[_0x4855d9(0x26f)]=function(_0x210bf8){const _0x23d967=_0x4855d9;if(!this[_0x23d967(0x405)](_0x210bf8)&&!this[_0x23d967(0x400)](_0x210bf8))return![];if(Imported[_0x23d967(0x3c1)]&&this['isWeapon'](_0x210bf8))return![];if(!_0x210bf8[_0x23d967(0x37a)])return![];return _0x210bf8[_0x23d967(0x37a)]['match'](/<CURSED>/i);},DataManager[_0x4855d9(0x392)]=function(_0x123cf3){const _0x3b882e=_0x4855d9;if(!_0x123cf3)return _0x123cf3;if(!this[_0x3b882e(0x405)](_0x123cf3)&&!this[_0x3b882e(0x400)](_0x123cf3))return _0x123cf3;if(_0x123cf3[_0x3b882e(0x37a)]['match'](/<PURIFY TRANSFORM:[ ](.*)>/i)){const _0x369e87=String(RegExp['$1'])[_0x3b882e(0x626)](),_0x1d951c=/^\d+$/[_0x3b882e(0x285)](_0x369e87);if(_0x1d951c){if(this[_0x3b882e(0x405)](_0x123cf3))return $dataWeapons[Number(_0x369e87)];if(this[_0x3b882e(0x400)](_0x123cf3))return $dataArmors[Number(_0x369e87)];}else{if(this[_0x3b882e(0x405)](_0x123cf3))return $dataWeapons[this[_0x3b882e(0x2ac)](_0x369e87)];if(this[_0x3b882e(0x400)](_0x123cf3))return $dataArmors[this[_0x3b882e(0x4bb)](_0x369e87)];}}return _0x123cf3;},Game_Party['prototype'][_0x4855d9(0x49b)]=function(){const _0x3227e4=_0x4855d9,_0x2231d2=this[_0x3227e4(0x456)]();for(const _0x18756e of _0x2231d2){if(!_0x18756e)continue;_0x18756e[_0x3227e4(0x49b)]();}},Game_Actor['prototype'][_0x4855d9(0x49b)]=function(){const _0x508060=_0x4855d9,_0x5f26e6=this[_0x508060(0x61a)]()['length'];for(let _0x462d3f=0x0;_0x462d3f<_0x5f26e6;_0x462d3f++){const _0x298c7d=this['_equips'][_0x462d3f];if(!_0x298c7d)continue;const _0x5e72f9=_0x298c7d['object']();if(!DataManager[_0x508060(0x26f)](_0x5e72f9))continue;let _0x57c4aa=DataManager[_0x508060(0x392)](_0x5e72f9);this['isPurifyItemSwapOk'](_0x5e72f9,_0x57c4aa)?(!this[_0x508060(0x423)][_0x462d3f]&&(this[_0x508060(0x423)][_0x462d3f]=new Game_Item()),this['_equips'][_0x462d3f][_0x508060(0x431)](_0x57c4aa),this['refresh']()):this[_0x508060(0x3ae)](_0x462d3f,null);}},Game_Actor['prototype'][_0x4855d9(0x222)]=function(_0x440ae4,_0x5cfce7){const _0x53a63e=_0x4855d9;if(_0x440ae4===_0x5cfce7)return![];const _0x26ba38=DataManager[_0x53a63e(0x2fa)](_0x5cfce7);if(!_0x26ba38[_0x53a63e(0x5a2)](_0x440ae4[_0x53a63e(0x30c)]))return![];if(DataManager[_0x53a63e(0x405)](_0x5cfce7))return this['isEquipWtypeOk'](_0x5cfce7[_0x53a63e(0x2c9)]);else{if(DataManager[_0x53a63e(0x400)](_0x5cfce7))return this[_0x53a63e(0x4f7)](_0x5cfce7['atypeId']);}return![];},TextManager[_0x4855d9(0x27d)]={'helpDesc':{'equip':VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x4e9)]['EquipScene'][_0x4855d9(0x3ac)]??'Pick\x20and\x20choose\x20equipment\x20to\x20change.','optimize':VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x4e9)][_0x4855d9(0x625)][_0x4855d9(0x3e5)]??_0x4855d9(0x2b1),'clear':VisuMZ['ItemsEquipsCore'][_0x4855d9(0x4e9)]['EquipScene']['clearCmdDesc']??_0x4855d9(0x379)}},ColorManager[_0x4855d9(0x3f0)]=function(_0x31718d){const _0x14bd34=_0x4855d9;if(!_0x31718d)return this[_0x14bd34(0x3e2)]();else{if(_0x31718d[_0x14bd34(0x37a)]['match'](/<COLOR:[ ](\d+)>/i))return this[_0x14bd34(0x60f)](Number(RegExp['$1'])['clamp'](0x0,0x1f));else return _0x31718d[_0x14bd34(0x37a)][_0x14bd34(0x325)](/<COLOR:[ ]#(.*)>/i)?'#'+String(RegExp['$1']):this[_0x14bd34(0x3e2)]();}},ColorManager[_0x4855d9(0x3de)]=function(_0x285519){const _0x347662=_0x4855d9;return _0x285519=String(_0x285519),_0x285519['match'](/#(.*)/i)?_0x347662(0x44e)[_0x347662(0x4b0)](String(RegExp['$1'])):this['textColor'](Number(_0x285519));},SceneManager['isSceneShop']=function(){const _0x5a5766=_0x4855d9;return this['_scene']&&this[_0x5a5766(0x3a8)][_0x5a5766(0x204)]===Scene_Shop;},Game_Temp['prototype'][_0x4855d9(0x3b5)]=function(){const _0x1c0f65=_0x4855d9;if(this[_0x1c0f65(0x262)])return![];return VisuMZ[_0x1c0f65(0x37f)]['Settings'][_0x1c0f65(0x608)][_0x1c0f65(0x420)];},VisuMZ[_0x4855d9(0x3f8)]=VisuMZ['ItemsEquipsCore'][_0x4855d9(0x4e9)][_0x4855d9(0x1eb)][_0x4855d9(0x5db)],VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x3e7)]=Game_BattlerBase['prototype'][_0x4855d9(0x370)],Game_BattlerBase[_0x4855d9(0x3d0)][_0x4855d9(0x370)]=function(_0x319653){const _0x18586a=_0x4855d9;return this[_0x18586a(0x467)]?this[_0x18586a(0x5cc)]?VisuMZ[_0x18586a(0x3f8)]:0x1:VisuMZ[_0x18586a(0x37f)][_0x18586a(0x3e7)][_0x18586a(0x60d)](this,_0x319653);},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x5f7)]=Game_BattlerBase[_0x4855d9(0x3d0)][_0x4855d9(0x534)],Game_BattlerBase[_0x4855d9(0x3d0)][_0x4855d9(0x534)]=function(_0x34dc1d){const _0x159794=_0x4855d9;if(!_0x34dc1d)return![];if(!VisuMZ['ItemsEquipsCore'][_0x159794(0x5f7)]['call'](this,_0x34dc1d))return![];if(!this[_0x159794(0x459)](_0x34dc1d))return![];if(!this['meetsItemConditionsJS'](_0x34dc1d))return![];return!![];},Game_BattlerBase[_0x4855d9(0x3d0)][_0x4855d9(0x459)]=function(_0x29387c){const _0x5a69de=_0x4855d9;if(!this[_0x5a69de(0x515)](_0x29387c))return![];return!![];},Game_BattlerBase['prototype'][_0x4855d9(0x515)]=function(_0x3ba4da){const _0x4f45e8=_0x4855d9,_0x263921=_0x3ba4da[_0x4f45e8(0x37a)];if(_0x263921['match'](/<ENABLE[ ](?:SW|SWITCH|SWITCHES):[ ]*(\d+(?:\s*,\s*\d+)*)>/i)){const _0x5cd910=JSON[_0x4f45e8(0x269)]('['+RegExp['$1'][_0x4f45e8(0x325)](/\d+/g)+']');for(const _0x541948 of _0x5cd910){if(!$gameSwitches['value'](_0x541948))return![];}return!![];}if(_0x263921[_0x4f45e8(0x325)](/<ENABLE ALL[ ](?:SW|SWITCH|SWITCHES):[ ]*(\d+(?:\s*,\s*\d+)*)>/i)){const _0x2162af=JSON[_0x4f45e8(0x269)]('['+RegExp['$1'][_0x4f45e8(0x325)](/\d+/g)+']');for(const _0x2b6486 of _0x2162af){if(!$gameSwitches[_0x4f45e8(0x5d7)](_0x2b6486))return![];}return!![];}if(_0x263921['match'](/<ENABLE ANY[ ](?:SW|SWITCH|SWITCHES):[ ]*(\d+(?:\s*,\s*\d+)*)>/i)){const _0x4a8d71=JSON['parse']('['+RegExp['$1'][_0x4f45e8(0x325)](/\d+/g)+']');for(const _0x35d124 of _0x4a8d71){if($gameSwitches[_0x4f45e8(0x5d7)](_0x35d124))return!![];}return![];}if(_0x263921[_0x4f45e8(0x325)](/<DISABLE[ ](?:SW|SWITCH|SWITCHES):[ ]*(\d+(?:\s*,\s*\d+)*)>/i)){const _0x45f7f8=JSON[_0x4f45e8(0x269)]('['+RegExp['$1'][_0x4f45e8(0x325)](/\d+/g)+']');for(const _0x42dd32 of _0x45f7f8){if(!$gameSwitches[_0x4f45e8(0x5d7)](_0x42dd32))return!![];}return![];}if(_0x263921['match'](/<DISABLE ALL[ ](?:SW|SWITCH|SWITCHES):[ ]*(\d+(?:\s*,\s*\d+)*)>/i)){const _0x594164=JSON[_0x4f45e8(0x269)]('['+RegExp['$1'][_0x4f45e8(0x325)](/\d+/g)+']');for(const _0x60777a of _0x594164){if(!$gameSwitches[_0x4f45e8(0x5d7)](_0x60777a))return!![];}return![];}if(_0x263921[_0x4f45e8(0x325)](/<DISABLE ANY[ ](?:SW|SWITCH|SWITCHES):[ ]*(\d+(?:\s*,\s*\d+)*)>/i)){const _0x16e070=JSON[_0x4f45e8(0x269)]('['+RegExp['$1'][_0x4f45e8(0x325)](/\d+/g)+']');for(const _0x57f4e1 of _0x16e070){if($gameSwitches[_0x4f45e8(0x5d7)](_0x57f4e1))return![];}return!![];}return!![];},Game_BattlerBase[_0x4855d9(0x3d0)][_0x4855d9(0x356)]=function(_0x3ddb16){const _0x44183f=_0x4855d9,_0x562bef=_0x3ddb16[_0x44183f(0x37a)],_0x3753c9=VisuMZ['ItemsEquipsCore'][_0x44183f(0x558)];return _0x3753c9[_0x3ddb16['id']]?_0x3753c9[_0x3ddb16['id']][_0x44183f(0x60d)](this,_0x3ddb16):!![];},Game_Actor['prototype'][_0x4855d9(0x48b)]=function(){const _0x266fc3=_0x4855d9,_0x896cfd=this['equipSlots']()['length'];for(let _0xe7f5be=0x0;_0xe7f5be<_0x896cfd;_0xe7f5be++){if(this[_0x266fc3(0x3a6)](_0xe7f5be))this[_0x266fc3(0x3ae)](_0xe7f5be,null);}},Game_Actor[_0x4855d9(0x3d0)][_0x4855d9(0x3a6)]=function(_0x4af968){const _0x3f8f4a=_0x4855d9;return this[_0x3f8f4a(0x298)]()[_0x3f8f4a(0x5a2)](this[_0x3f8f4a(0x61a)]()[_0x4af968])?![]:this[_0x3f8f4a(0x329)](_0x4af968);},Game_Actor['prototype'][_0x4855d9(0x298)]=function(){const _0x3b1f94=_0x4855d9;return VisuMZ[_0x3b1f94(0x37f)][_0x3b1f94(0x4e9)][_0x3b1f94(0x625)]['NonRemoveETypes'];},Game_Actor['prototype']['optimizeEquipments']=function(){const _0x344b31=_0x4855d9,_0x4676b1=this[_0x344b31(0x61a)]()[_0x344b31(0x523)];for(let _0x3934fc=0x0;_0x3934fc<_0x4676b1;_0x3934fc++){if(this[_0x344b31(0x249)](_0x3934fc))this[_0x344b31(0x3ae)](_0x3934fc,null);}for(let _0x5054a0=0x0;_0x5054a0<_0x4676b1;_0x5054a0++){if(this[_0x344b31(0x249)](_0x5054a0))this[_0x344b31(0x3ae)](_0x5054a0,this['bestEquipItem'](_0x5054a0));}},Game_Actor[_0x4855d9(0x3d0)]['isOptimizeEquipOk']=function(_0xe35c1){const _0x32bb0e=_0x4855d9;return this[_0x32bb0e(0x3f1)]()[_0x32bb0e(0x5a2)](this['equipSlots']()[_0xe35c1])?![]:this['isEquipChangeOk'](_0xe35c1);},VisuMZ[_0x4855d9(0x37f)]['Game_Actor_isEquipChangeOk']=Game_Actor['prototype'][_0x4855d9(0x329)],Game_Actor[_0x4855d9(0x3d0)][_0x4855d9(0x329)]=function(_0x3a59a3){const _0x490e4a=_0x4855d9;!this[_0x490e4a(0x423)][_0x3a59a3]&&(this[_0x490e4a(0x423)][_0x3a59a3]=new Game_Item());const _0xf1c891=this[_0x490e4a(0x423)][_0x3a59a3];if(_0xf1c891){const _0xdc7ed7=_0xf1c891[_0x490e4a(0x364)]();if(DataManager[_0x490e4a(0x26f)](_0xdc7ed7))return![];}return VisuMZ[_0x490e4a(0x37f)][_0x490e4a(0x1f2)]['call'](this,_0x3a59a3);},Game_Actor[_0x4855d9(0x3d0)][_0x4855d9(0x3f1)]=function(){const _0x3f692c=_0x4855d9;return VisuMZ[_0x3f692c(0x37f)][_0x3f692c(0x4e9)][_0x3f692c(0x625)][_0x3f692c(0x208)];},VisuMZ[_0x4855d9(0x37f)]['Game_Actor_tradeItemWithParty']=Game_Actor['prototype'][_0x4855d9(0x1f4)],Game_Actor[_0x4855d9(0x3d0)][_0x4855d9(0x1f4)]=function(_0x40d53b,_0x1ab858){const _0x52e268=_0x4855d9;if(this[_0x52e268(0x598)])return![];$gameTemp[_0x52e268(0x262)]=!![];const _0x24388b=VisuMZ[_0x52e268(0x37f)][_0x52e268(0x2f1)][_0x52e268(0x60d)](this,_0x40d53b,_0x1ab858);return $gameTemp[_0x52e268(0x262)]=![],_0x24388b;},Game_Actor['prototype']['changeEquipById']=function(_0x3a9324,_0x55e497){const _0x4003d6=_0x4855d9,_0x4a6e0f=this[_0x4003d6(0x34f)](_0x3a9324);if(_0x4a6e0f<0x0)return;const _0x187590=_0x3a9324===0x1?$dataWeapons[_0x55e497]:$dataArmors[_0x55e497];this[_0x4003d6(0x3ae)](_0x4a6e0f,_0x187590);},Game_Actor[_0x4855d9(0x3d0)][_0x4855d9(0x34f)]=function(_0x34dee8){const _0x4fdd44=_0x4855d9;let _0x4acba6=0x0;const _0x4bb104=this[_0x4fdd44(0x61a)](),_0x26dd98=this[_0x4fdd44(0x483)]();for(let _0x17a99e=0x0;_0x17a99e<_0x4bb104[_0x4fdd44(0x523)];_0x17a99e++){if(_0x4bb104[_0x17a99e]===_0x34dee8){_0x4acba6=_0x17a99e;if(!_0x26dd98[_0x17a99e])return _0x4acba6;}}return _0x4acba6;},VisuMZ[_0x4855d9(0x37f)]['Game_Actor_paramPlus']=Game_Actor['prototype']['paramPlus'],Game_Actor[_0x4855d9(0x3d0)][_0x4855d9(0x616)]=function(_0x24a28b){const _0x26d7f8=_0x4855d9;let _0x1e6382=VisuMZ[_0x26d7f8(0x37f)]['Game_Actor_paramPlus'][_0x26d7f8(0x60d)](this,_0x24a28b);for(const _0x57924a of this['equips']()){if(_0x57924a)_0x1e6382+=this[_0x26d7f8(0x42d)](_0x57924a,_0x24a28b);}return _0x1e6382;},Game_Actor[_0x4855d9(0x3d0)][_0x4855d9(0x42d)]=function(_0x1cb156,_0x42fb1a){const _0x515563=_0x4855d9;if(this[_0x515563(0x559)])return 0x0;const _0x4bba72=(DataManager[_0x515563(0x405)](_0x1cb156)?_0x515563(0x5df):_0x515563(0x3ba))[_0x515563(0x4b0)](_0x1cb156['id']),_0x2328a9='%1-%2'[_0x515563(0x4b0)](_0x4bba72,_0x42fb1a);if(VisuMZ['ItemsEquipsCore'][_0x515563(0x1f6)][_0x2328a9]){this['_calculatingJSParameters']=!![];const _0x56cef5=VisuMZ[_0x515563(0x37f)][_0x515563(0x1f6)][_0x2328a9][_0x515563(0x60d)](this,_0x1cb156,_0x42fb1a);return this[_0x515563(0x559)]=![],_0x56cef5;}else return 0x0;},Game_Actor[_0x4855d9(0x3d0)][_0x4855d9(0x3b1)]=function(_0x3ef822){const _0x22c77f=_0x4855d9;this['_shopStatusMenuMode']=!![],this[_0x22c77f(0x5cc)]=_0x3ef822;},Game_Actor['prototype']['initEquips']=function(_0x37fca4){const _0x5b2a64=_0x4855d9;_0x37fca4=this[_0x5b2a64(0x52c)](_0x37fca4);const _0x2fcd01=this[_0x5b2a64(0x61a)]();this[_0x5b2a64(0x423)]=[];for(let _0x37935b=0x0;_0x37935b<_0x2fcd01[_0x5b2a64(0x523)];_0x37935b++){this[_0x5b2a64(0x423)][_0x37935b]=new Game_Item();}for(let _0xd8b008=0x0;_0xd8b008<_0x2fcd01[_0x5b2a64(0x523)];_0xd8b008++){const _0x429055=_0x2fcd01[_0xd8b008],_0x5705a7=this[_0x5b2a64(0x58a)](_0x37fca4,_0x429055);if(this[_0x5b2a64(0x446)](_0x5705a7))this[_0x5b2a64(0x423)][_0xd8b008][_0x5b2a64(0x431)](_0x5705a7);}this[_0x5b2a64(0x27b)](!![]),this[_0x5b2a64(0x592)]();},Game_Actor['prototype'][_0x4855d9(0x52c)]=function(_0x30f640){const _0x4fe734=_0x4855d9,_0x494965=[];for(let _0x3ee4a6=0x0;_0x3ee4a6<_0x30f640[_0x4fe734(0x523)];_0x3ee4a6++){const _0x4edc4c=_0x30f640[_0x3ee4a6];if(_0x4edc4c<=0x0)continue;const _0x1bc382=$dataSystem[_0x4fe734(0x346)][_0x3ee4a6+0x1];if(_0x1bc382===$dataSystem[_0x4fe734(0x346)][0x1]||_0x3ee4a6===0x1&&this[_0x4fe734(0x5bb)]())_0x494965[_0x4fe734(0x505)]($dataWeapons[_0x4edc4c]);else{if(BattleManager[_0x4fe734(0x565)]()){const _0x184b46=$dataArmors[_0x4edc4c];_0x184b46&&_0x184b46[_0x4fe734(0x30c)]===_0x3ee4a6+0x1&&_0x494965[_0x4fe734(0x505)](_0x184b46);}else{const _0x47c453=$dataArmors[_0x4edc4c];_0x47c453&&_0x47c453[_0x4fe734(0x30c)]===_0x3ee4a6+0x1&&_0x494965[_0x4fe734(0x505)](_0x47c453);}}}return _0x494965;},Game_Actor['prototype']['getMatchingInitEquip']=function(_0x1f8294,_0x57f4e2){const _0x3f6183=_0x4855d9;for(const _0x48e7a5 of _0x1f8294){if(!_0x48e7a5)continue;if(_0x48e7a5[_0x3f6183(0x30c)]===_0x57f4e2)return _0x1f8294[_0x3f6183(0x38e)](_0x1f8294[_0x3f6183(0x3d8)](_0x48e7a5),0x1),_0x48e7a5;}return null;},Game_Actor[_0x4855d9(0x3d0)][_0x4855d9(0x61a)]=function(){const _0x252a74=_0x4855d9,_0x1326dd=VisuMZ[_0x252a74(0x37f)]['deepCopy'](this[_0x252a74(0x417)]||this['currentClass']()[_0x252a74(0x61a)]);if(_0x1326dd[_0x252a74(0x523)]>=0x2&&this[_0x252a74(0x5bb)]())_0x1326dd[0x1]=0x1;return _0x1326dd;},Game_Actor[_0x4855d9(0x3d0)]['forceChangeEquipSlots']=function(_0x55e854){const _0x2d3eac=_0x4855d9;_0x55e854[_0x2d3eac(0x50e)](0x0),_0x55e854[_0x2d3eac(0x50e)](-0x1),this[_0x2d3eac(0x417)]=_0x55e854,this['refresh'](),this[_0x2d3eac(0x469)]();},Game_Actor[_0x4855d9(0x3d0)][_0x4855d9(0x4de)]=function(){const _0x39f5f4=_0x4855d9;this[_0x39f5f4(0x417)]=undefined,this[_0x39f5f4(0x592)](),this[_0x39f5f4(0x469)]();},Game_Actor['prototype'][_0x4855d9(0x469)]=function(){const _0x3aefe1=_0x4855d9;let _0x4ba2bb=this[_0x3aefe1(0x61a)]()[_0x3aefe1(0x523)];while(this['_equips'][_0x3aefe1(0x523)]>_0x4ba2bb){const _0x3dffe0=this[_0x3aefe1(0x423)][this[_0x3aefe1(0x423)][_0x3aefe1(0x523)]-0x1];_0x3dffe0&&_0x3dffe0['object']()&&$gameParty[_0x3aefe1(0x557)](_0x3dffe0[_0x3aefe1(0x364)](),0x1),this['_equips'][_0x3aefe1(0x53a)]();}while(_0x4ba2bb>this[_0x3aefe1(0x423)][_0x3aefe1(0x523)]){this[_0x3aefe1(0x423)][_0x3aefe1(0x505)](new Game_Item());}},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x572)]=Game_Actor[_0x4855d9(0x3d0)][_0x4855d9(0x5f9)],Game_Actor['prototype']['changeClass']=function(_0x2c7ae4,_0x5d6c6c){const _0x356164=_0x4855d9;VisuMZ['ItemsEquipsCore'][_0x356164(0x572)][_0x356164(0x60d)](this,_0x2c7ae4,_0x5d6c6c),this[_0x356164(0x469)]();},Game_Actor[_0x4855d9(0x3d0)][_0x4855d9(0x434)]=function(){const _0x24af6e=_0x4855d9,_0x3e8094=this[_0x24af6e(0x61a)]();for(let _0x2638de=0x0;_0x2638de<_0x3e8094[_0x24af6e(0x523)];_0x2638de++){if(!this[_0x24af6e(0x423)][_0x2638de])this['_equips'][_0x2638de]=new Game_Item();}this[_0x24af6e(0x27b)](![]),this[_0x24af6e(0x592)]();},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x25e)]=Game_Actor[_0x4855d9(0x3d0)]['changeEquip'],Game_Actor[_0x4855d9(0x3d0)][_0x4855d9(0x3ae)]=function(_0x174ac5,_0x557b92){const _0x4778ab=_0x4855d9;if(!this[_0x4778ab(0x598)]){const _0x19daf5=JsonEx['makeDeepCopy'](this);_0x19daf5['_tempActor']=!![],this[_0x4778ab(0x520)](_0x174ac5,_0x557b92),this[_0x4778ab(0x2e5)](_0x19daf5);}else this[_0x4778ab(0x520)](_0x174ac5,_0x557b92);},VisuMZ[_0x4855d9(0x37f)]['Game_Actor_forceChangeEquip']=Game_Actor['prototype'][_0x4855d9(0x494)],Game_Actor[_0x4855d9(0x3d0)]['forceChangeEquip']=function(_0x165d9d,_0x20af7d){const _0x588a04=_0x4855d9;!this[_0x588a04(0x423)][_0x165d9d]&&(this[_0x588a04(0x423)][_0x165d9d]=new Game_Item());if(!this[_0x588a04(0x598)]){const _0x474c25=JsonEx[_0x588a04(0x4f4)](this);_0x474c25[_0x588a04(0x598)]=!![],VisuMZ[_0x588a04(0x37f)][_0x588a04(0x3af)][_0x588a04(0x60d)](this,_0x165d9d,_0x20af7d),this[_0x588a04(0x2e5)](_0x474c25);}else VisuMZ['ItemsEquipsCore']['Game_Actor_forceChangeEquip'][_0x588a04(0x60d)](this,_0x165d9d,_0x20af7d);},VisuMZ[_0x4855d9(0x37f)]['Game_Actor_discardEquip']=Game_Actor[_0x4855d9(0x3d0)]['discardEquip'],Game_Actor[_0x4855d9(0x3d0)]['discardEquip']=function(_0x44cfec){const _0x149316=_0x4855d9;if(!this['_tempActor']){const _0x2f1f5f=JsonEx[_0x149316(0x4f4)](this);_0x2f1f5f['_tempActor']=!![],VisuMZ[_0x149316(0x37f)][_0x149316(0x4c6)][_0x149316(0x60d)](this,_0x44cfec),this['equipAdjustHpMp'](_0x2f1f5f);}else VisuMZ[_0x149316(0x37f)][_0x149316(0x4c6)][_0x149316(0x60d)](this,_0x44cfec);},Game_Actor[_0x4855d9(0x3d0)]['releaseUnequippableItems']=function(_0x1c82d8){const _0x24590d=_0x4855d9;if(this[_0x24590d(0x4c3)])return;let _0x5d8503=0x0;for(;;){_0x5d8503++;if(_0x5d8503>0x3)break;const _0x597bdd=this[_0x24590d(0x61a)](),_0x54f1ed=this['equips'](),_0x13189e=_0x54f1ed['length'];let _0x9b8348=![];for(let _0x40a5f1=0x0;_0x40a5f1<_0x13189e;_0x40a5f1++){const _0x131c20=_0x54f1ed[_0x40a5f1];if(!_0x131c20)continue;const _0x2c5a4e=DataManager[_0x24590d(0x2fa)](_0x131c20);if(!this[_0x24590d(0x446)](_0x131c20)||!_0x2c5a4e[_0x24590d(0x5a2)](_0x597bdd[_0x40a5f1])){!_0x1c82d8&&this[_0x24590d(0x1f4)](null,_0x131c20);if(!this[_0x24590d(0x598)]){const _0x525ecd=JsonEx[_0x24590d(0x4f4)](this);_0x525ecd[_0x24590d(0x598)]=!![],this['_equips'][_0x40a5f1][_0x24590d(0x431)](null),this['_bypassReleaseUnequippableItemsItemsEquipsCore']=!![],this[_0x24590d(0x2e5)](_0x525ecd),this[_0x24590d(0x4c3)]=undefined;}else{if(this[_0x24590d(0x423)][_0x40a5f1])this['_equips'][_0x40a5f1][_0x24590d(0x431)](null);else continue;}_0x9b8348=!![];}}if(!_0x9b8348)break;}},Game_Actor['prototype']['equipAdjustHpMp']=function(_0x545c3a){const _0x390e7d=_0x4855d9;if(this[_0x390e7d(0x598)])return;if(!VisuMZ['ItemsEquipsCore'][_0x390e7d(0x4e9)][_0x390e7d(0x625)][_0x390e7d(0x460)])return;const _0x3c3618=Math['round'](_0x545c3a[_0x390e7d(0x492)]()*this[_0x390e7d(0x395)]),_0x4223df=Math[_0x390e7d(0x571)](_0x545c3a[_0x390e7d(0x2dc)]()*this[_0x390e7d(0x215)]);if(this['hp']>0x0)this[_0x390e7d(0x53e)](_0x3c3618);if(this['mp']>0x0)this[_0x390e7d(0x278)](_0x4223df);},Game_Actor[_0x4855d9(0x3d0)][_0x4855d9(0x520)]=function(_0x48f847,_0x5e4324){const _0x4f1d12=_0x4855d9;if(!this[_0x4f1d12(0x1f4)](_0x5e4324,this['equips']()[_0x48f847]))return;if(_0x5e4324){const _0x3f636f=DataManager[_0x4f1d12(0x2fa)](_0x5e4324);if(!_0x3f636f[_0x4f1d12(0x5a2)](this[_0x4f1d12(0x61a)]()[_0x48f847]))return;}!this[_0x4f1d12(0x423)][_0x48f847]&&(this[_0x4f1d12(0x423)][_0x48f847]=new Game_Item());this[_0x4f1d12(0x423)][_0x48f847][_0x4f1d12(0x431)](_0x5e4324);if(VisuMZ[_0x4f1d12(0x37f)][_0x4f1d12(0x3d5)](_0x5e4324)){const _0xd856a2=VisuMZ[_0x4f1d12(0x37f)][_0x4f1d12(0x4e9)][_0x4f1d12(0x625)]['CursedTextPopup']||'',_0x21cea2=this[_0x4f1d12(0x2ea)](),_0x5faba6='\x5cI[%1]'[_0x4f1d12(0x4b0)](_0x5e4324[_0x4f1d12(0x3a2)]),_0x463697=_0x5e4324[_0x4f1d12(0x2ea)]||'';let _0x4a4ae7=_0xd856a2[_0x4f1d12(0x4b0)](_0x21cea2,_0x5faba6,_0x463697);if(VisuMZ[_0x4f1d12(0x5e1)][_0x4f1d12(0x56c)]>=1.79&&_0x4a4ae7[_0x4f1d12(0x523)]>0x0)$textPopup(_0x4a4ae7);}this[_0x4f1d12(0x592)]();},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x3d5)]=function(_0x5e756c){const _0xb6f322=_0x4855d9;if(!_0x5e756c)return![];if(!Imported[_0xb6f322(0x20f)])return![];if(VisuMZ[_0xb6f322(0x5e1)]['version']<1.79)return![];return DataManager[_0xb6f322(0x26f)](_0x5e756c);},Game_Actor[_0x4855d9(0x3d0)][_0x4855d9(0x377)]=function(_0x4d630e){const _0x1a92dc=_0x4855d9,_0x6c0f11=this[_0x1a92dc(0x61a)]()[_0x4d630e],_0x8d9cc5=$gameParty['equipItems']()[_0x1a92dc(0x35f)](_0x30a590=>DataManager['getEtypeIDs'](_0x30a590)[_0x1a92dc(0x5a2)](_0x6c0f11)&&this[_0x1a92dc(0x446)](_0x30a590)&&!DataManager[_0x1a92dc(0x26f)](_0x30a590));let _0x545355=null,_0x8aeab5=-0x3e8;for(let _0x15c7fb=0x0;_0x15c7fb<_0x8d9cc5[_0x1a92dc(0x523)];_0x15c7fb++){const _0x2bcd01=_0x8d9cc5[_0x15c7fb];if(!this[_0x1a92dc(0x5a1)](_0x2bcd01))continue;const _0x1bb05f=this['calcEquipItemPerformance'](_0x2bcd01);_0x1bb05f>_0x8aeab5&&(_0x8aeab5=_0x1bb05f,_0x545355=_0x2bcd01);}return _0x545355;},Game_Actor[_0x4855d9(0x3d0)][_0x4855d9(0x5a1)]=function(_0x5d57b5){const _0x4402a4=_0x4855d9;if(!_0x5d57b5)return![];const _0x33374b=_0x5d57b5?_0x5d57b5['note']:'';if(_0x33374b[_0x4402a4(0x325)](/<EQUIP COPY LIMIT:[ ](\d+)>/i)){const _0x16afb0=Number(RegExp['$1'])||0x1,_0x424e4b=this['equips']()['filter'](_0x3a8446=>_0x3a8446===_0x5d57b5);if(_0x424e4b[_0x4402a4(0x523)]>=_0x16afb0)return![];}if(DataManager[_0x4402a4(0x405)](_0x5d57b5)){if(_0x33374b[_0x4402a4(0x325)](/<EQUIP WEAPON TYPE LIMIT:[ ](\d+)>/i)){const _0x4b2a9a=Number(RegExp['$1'])||0x1,_0x539d56=this[_0x4402a4(0x288)]()[_0x4402a4(0x50e)](null)[_0x4402a4(0x35f)](_0x3e4925=>_0x3e4925[_0x4402a4(0x2c9)]===_0x5d57b5[_0x4402a4(0x2c9)]);if(_0x539d56['length']>=_0x4b2a9a)return![];}{const _0x57b49b=this['weapons']()[_0x4402a4(0x50e)](null)[_0x4402a4(0x35f)](_0xc5058=>_0xc5058['wtypeId']===_0x5d57b5[_0x4402a4(0x2c9)]);if(_0x57b49b[_0x4402a4(0x523)]>0x0){let _0x3b14db=0x270f;for(const _0x523e21 of _0x57b49b){_0x523e21['note'][_0x4402a4(0x325)](/<EQUIP WEAPON TYPE LIMIT:[ ](\d+)>/i)&&(_0x3b14db=Math[_0x4402a4(0x24a)](_0x3b14db,Number(RegExp['$1'])));}if(_0x57b49b[_0x4402a4(0x523)]>=_0x3b14db)return![];}}}if(DataManager[_0x4402a4(0x400)](_0x5d57b5)){if(_0x33374b[_0x4402a4(0x325)](/<EQUIP ARMOR TYPE LIMIT:[ ](\d+)>/i)){const _0x1fce5e=Number(RegExp['$1'])||0x1,_0x41c042=this[_0x4402a4(0x570)]()['remove'](null)[_0x4402a4(0x35f)](_0xa523cf=>_0xa523cf['atypeId']===_0x5d57b5[_0x4402a4(0x23a)]);if(_0x41c042[_0x4402a4(0x523)]>=_0x1fce5e)return![];}{const _0x4abd95=this[_0x4402a4(0x570)]()['remove'](null)[_0x4402a4(0x35f)](_0x4683c8=>_0x4683c8[_0x4402a4(0x23a)]===_0x5d57b5[_0x4402a4(0x23a)]);if(_0x4abd95[_0x4402a4(0x523)]>0x0){let _0x116b6a=0x270f;for(const _0xb22e3e of _0x4abd95){_0xb22e3e[_0x4402a4(0x37a)][_0x4402a4(0x325)](/<EQUIP ARMOR TYPE LIMIT:[ ](\d+)>/i)&&(_0x116b6a=Math[_0x4402a4(0x24a)](_0x116b6a,Number(RegExp['$1'])));}if(_0x4abd95[_0x4402a4(0x523)]>=_0x116b6a)return![];}}}return!![];},VisuMZ[_0x4855d9(0x37f)]['Game_Party_initialize']=Game_Party[_0x4855d9(0x3d0)][_0x4855d9(0x53b)],Game_Party[_0x4855d9(0x3d0)][_0x4855d9(0x53b)]=function(){const _0x3ccd11=_0x4855d9;VisuMZ[_0x3ccd11(0x37f)][_0x3ccd11(0x517)][_0x3ccd11(0x60d)](this),this[_0x3ccd11(0x5f6)](),this['initShopTrackingData']();},Game_Party[_0x4855d9(0x3d0)]['initNewItemsList']=function(){this['_newItemsList']=[];},Game_Party[_0x4855d9(0x3d0)][_0x4855d9(0x26c)]=function(_0x56da59){const _0x2ce545=_0x4855d9;if(!$gameTemp[_0x2ce545(0x3b5)]())return![];if(this['_newItemsList']===undefined)this[_0x2ce545(0x5f6)]();let _0x51024b='';if(DataManager[_0x2ce545(0x281)](_0x56da59))_0x51024b=_0x2ce545(0x606)['format'](_0x56da59['id']);else{if(DataManager[_0x2ce545(0x405)](_0x56da59))_0x51024b=_0x2ce545(0x575)[_0x2ce545(0x4b0)](_0x56da59['id']);else{if(DataManager['isArmor'](_0x56da59))_0x51024b='armor-%1'['format'](_0x56da59['id']);else return;}}return this[_0x2ce545(0x279)][_0x2ce545(0x5a2)](_0x51024b);},Game_Party['prototype'][_0x4855d9(0x330)]=function(_0x339145){const _0x1710e6=_0x4855d9;if(!$gameTemp[_0x1710e6(0x3b5)]())return;if(this[_0x1710e6(0x279)]===undefined)this[_0x1710e6(0x5f6)]();let _0x542f5f='';if(DataManager['isItem'](_0x339145))_0x542f5f=_0x1710e6(0x606)['format'](_0x339145['id']);else{if(DataManager[_0x1710e6(0x405)](_0x339145))_0x542f5f=_0x1710e6(0x575)[_0x1710e6(0x4b0)](_0x339145['id']);else{if(DataManager['isArmor'](_0x339145))_0x542f5f=_0x1710e6(0x513)[_0x1710e6(0x4b0)](_0x339145['id']);else return;}}if(!this[_0x1710e6(0x279)][_0x1710e6(0x5a2)](_0x542f5f))this[_0x1710e6(0x279)]['push'](_0x542f5f);},Game_Party[_0x4855d9(0x3d0)][_0x4855d9(0x29d)]=function(_0x163d68){const _0x113b75=_0x4855d9;if(!$gameTemp[_0x113b75(0x3b5)]())return;if(this[_0x113b75(0x279)]===undefined)this['initNewItemsList']();let _0x261fdc='';if(DataManager[_0x113b75(0x281)](_0x163d68))_0x261fdc=_0x113b75(0x606)[_0x113b75(0x4b0)](_0x163d68['id']);else{if(DataManager[_0x113b75(0x405)](_0x163d68))_0x261fdc=_0x113b75(0x575)[_0x113b75(0x4b0)](_0x163d68['id']);else{if(DataManager[_0x113b75(0x400)](_0x163d68))_0x261fdc=_0x113b75(0x513)['format'](_0x163d68['id']);else return;}}this[_0x113b75(0x279)][_0x113b75(0x5a2)](_0x261fdc)&&this[_0x113b75(0x279)][_0x113b75(0x38e)](this[_0x113b75(0x279)][_0x113b75(0x3d8)](_0x261fdc),0x1);},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x2db)]=Game_Party[_0x4855d9(0x3d0)][_0x4855d9(0x450)],Game_Party[_0x4855d9(0x3d0)][_0x4855d9(0x450)]=function(_0xad8c1b){const _0x15b332=_0x4855d9;if(DataManager[_0x15b332(0x391)](_0xad8c1b))_0xad8c1b=DataManager[_0x15b332(0x509)](_0xad8c1b);return VisuMZ[_0x15b332(0x37f)]['Game_Party_numItems']['call'](this,_0xad8c1b);},VisuMZ['ItemsEquipsCore']['Game_Party_gainItem']=Game_Party[_0x4855d9(0x3d0)][_0x4855d9(0x557)],Game_Party[_0x4855d9(0x3d0)][_0x4855d9(0x557)]=function(_0x4a7ffa,_0x421efa,_0xf2608f){const _0x2ec4ef=_0x4855d9;if(DataManager['isProxyItem'](_0x4a7ffa))_0x4a7ffa=null;const _0x56c544=this[_0x2ec4ef(0x450)](_0x4a7ffa);VisuMZ[_0x2ec4ef(0x37f)][_0x2ec4ef(0x31a)][_0x2ec4ef(0x60d)](this,_0x4a7ffa,_0x421efa,_0xf2608f);if(this['numItems'](_0x4a7ffa)>_0x56c544)this[_0x2ec4ef(0x330)](_0x4a7ffa);},Game_Party['prototype'][_0x4855d9(0x44f)]=function(_0x57687f){const _0x87c20b=_0x4855d9;if(DataManager[_0x87c20b(0x391)](_0x57687f))_0x57687f=DataManager['getProxyItem'](_0x57687f);return DataManager[_0x87c20b(0x478)](_0x57687f);},VisuMZ[_0x4855d9(0x37f)]['Game_Party_consumeItem']=Game_Party[_0x4855d9(0x3d0)][_0x4855d9(0x59b)],Game_Party[_0x4855d9(0x3d0)][_0x4855d9(0x59b)]=function(_0x5106bb){const _0xcec251=_0x4855d9;if(_0x5106bb){const _0x3eb173=_0x5106bb[_0xcec251(0x37a)]||'';if(_0x3eb173[_0xcec251(0x325)](/<(?:CONSERVE|PRESERVE):[ ](\d+)([%％])>/i)){const _0x52ce1e=Number(RegExp['$1'])*0.01;if(Math[_0xcec251(0x32d)]()<_0x52ce1e)return;}}VisuMZ[_0xcec251(0x37f)][_0xcec251(0x295)][_0xcec251(0x60d)](this,_0x5106bb);},Game_Party[_0x4855d9(0x3d0)][_0x4855d9(0x569)]=function(){const _0x589250=_0x4855d9;this[_0x589250(0x582)]={'buy':{'gold':0x0,'items':{}},'sell':{'gold':0x0,'items':{}}};},Game_Party[_0x4855d9(0x3d0)][_0x4855d9(0x410)]=function(){const _0x11dae8=_0x4855d9;return this[_0x11dae8(0x582)]===undefined&&this[_0x11dae8(0x569)](),this[_0x11dae8(0x582)];},Game_Party['prototype']['getShopTrackingItem']=function(_0x20f583,_0x407232){const _0x1dabea=_0x4855d9;if(!_0x407232)return 0x0;this[_0x1dabea(0x582)]===undefined&&this[_0x1dabea(0x569)]();const _0x196cad=this[_0x1dabea(0x410)]();if(!_0x196cad[_0x20f583])return 0x0;if(_0x407232===_0x1dabea(0x512))return _0x196cad[_0x20f583]['gold']=_0x196cad[_0x20f583][_0x1dabea(0x512)]||0x0,_0x196cad[_0x20f583][_0x1dabea(0x512)];else{if(DataManager[_0x1dabea(0x281)](_0x407232))key=_0x1dabea(0x606)['format'](_0x407232['id']);else{if(DataManager['isWeapon'](_0x407232))key=_0x1dabea(0x575)[_0x1dabea(0x4b0)](_0x407232['id']);else{if(DataManager[_0x1dabea(0x400)](_0x407232))key=_0x1dabea(0x513)['format'](_0x407232['id']);else return 0x0;}}}return _0x196cad[_0x20f583][_0x1dabea(0x382)][key]=_0x196cad[_0x20f583][_0x1dabea(0x382)][key]||0x0,_0x196cad[_0x20f583]['items'][key];},Game_Party[_0x4855d9(0x3d0)]['getShopTrackingItemBuy']=function(_0x1d49b1){const _0x16a82b=_0x4855d9;return this[_0x16a82b(0x3b4)](_0x16a82b(0x225),_0x1d49b1);},Game_Party[_0x4855d9(0x3d0)][_0x4855d9(0x27e)]=function(_0x495abe){const _0x5bbaa0=_0x4855d9;return this[_0x5bbaa0(0x3b4)]('sell',_0x495abe);},Game_Party['prototype'][_0x4855d9(0x629)]=function(){const _0x4ee322=_0x4855d9;return this[_0x4ee322(0x3b4)](_0x4ee322(0x225),_0x4ee322(0x512));},Game_Party[_0x4855d9(0x3d0)][_0x4855d9(0x55e)]=function(){const _0xf0138b=_0x4855d9;return this[_0xf0138b(0x3b4)](_0xf0138b(0x4da),'gold');},Game_Party[_0x4855d9(0x3d0)][_0x4855d9(0x352)]=function(_0x45a41f,_0x432af7,_0xa5a653){const _0x16d2fc=_0x4855d9;if(!_0x432af7)return;if(_0xa5a653<=0x0)return;this[_0x16d2fc(0x582)]===undefined&&this[_0x16d2fc(0x569)]();const _0x2c4d17=this['getShopTrackingData']();if(!_0x2c4d17[_0x45a41f])return;if(_0x432af7===_0x16d2fc(0x512)){_0x2c4d17[_0x45a41f][_0x16d2fc(0x512)]=_0x2c4d17[_0x45a41f]['gold']||0x0,_0x2c4d17[_0x45a41f]['gold']+=_0xa5a653;return;}else{if(DataManager[_0x16d2fc(0x281)](_0x432af7))key=_0x16d2fc(0x606)['format'](_0x432af7['id']);else{if(DataManager[_0x16d2fc(0x405)](_0x432af7))key='weapon-%1'[_0x16d2fc(0x4b0)](_0x432af7['id']);else{if(DataManager[_0x16d2fc(0x400)](_0x432af7))key=_0x16d2fc(0x513)['format'](_0x432af7['id']);else return;}}}_0x2c4d17[_0x45a41f][_0x16d2fc(0x382)][key]=_0x2c4d17[_0x45a41f][_0x16d2fc(0x382)][key]||0x0,_0x2c4d17[_0x45a41f]['items'][key]+=_0xa5a653;},Game_Party[_0x4855d9(0x3d0)][_0x4855d9(0x40b)]=function(_0x33ae16,_0x207047){const _0x2ddb97=_0x4855d9;this[_0x2ddb97(0x352)](_0x2ddb97(0x225),_0x33ae16,_0x207047);},Game_Party[_0x4855d9(0x3d0)][_0x4855d9(0x3c2)]=function(_0x34b1cf,_0x5cebe5){const _0x4ae9d7=_0x4855d9;this[_0x4ae9d7(0x352)](_0x4ae9d7(0x4da),_0x34b1cf,_0x5cebe5);},Game_Party[_0x4855d9(0x3d0)][_0x4855d9(0x3f9)]=function(_0x38bd34){this['addShopTrackingItem']('buy','gold',_0x38bd34);},Game_Party[_0x4855d9(0x3d0)][_0x4855d9(0x5dd)]=function(_0x112155){const _0x4db9cc=_0x4855d9;this[_0x4db9cc(0x352)](_0x4db9cc(0x4da),'gold',_0x112155);},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x2aa)]=Scene_ItemBase[_0x4855d9(0x3d0)][_0x4855d9(0x30f)],Scene_ItemBase[_0x4855d9(0x3d0)][_0x4855d9(0x30f)]=function(){const _0x2659fc=_0x4855d9;VisuMZ['ItemsEquipsCore'][_0x2659fc(0x2aa)][_0x2659fc(0x60d)](this),this[_0x2659fc(0x2be)][_0x2659fc(0x1e4)]();},Scene_Item[_0x4855d9(0x3d0)]['isBottomHelpMode']=function(){const _0xce81b7=_0x4855d9;if(ConfigManager[_0xce81b7(0x5b8)]&&ConfigManager['uiHelpPosition']!==undefined)return ConfigManager[_0xce81b7(0x3b6)];else return this[_0xce81b7(0x3dd)]()?this[_0xce81b7(0x60c)]()[_0xce81b7(0x325)](/LOWER/i):Scene_ItemBase[_0xce81b7(0x3d0)][_0xce81b7(0x62a)][_0xce81b7(0x60d)](this);},Scene_Item[_0x4855d9(0x3d0)]['isRightInputMode']=function(){const _0x44ab7c=_0x4855d9;if(ConfigManager['uiMenuStyle']&&ConfigManager['uiInputPosition']!==undefined)return ConfigManager[_0x44ab7c(0x2fb)];else return this[_0x44ab7c(0x3dd)]()?this['updatedLayoutStyle']()[_0x44ab7c(0x325)](/RIGHT/i):Scene_ItemBase['prototype'][_0x44ab7c(0x39c)]['call'](this);},Scene_Item[_0x4855d9(0x3d0)]['updatedLayoutStyle']=function(){const _0x15c9b6=_0x4855d9;return VisuMZ['ItemsEquipsCore'][_0x15c9b6(0x4e9)][_0x15c9b6(0x323)]['LayoutStyle'];},Scene_Item[_0x4855d9(0x3d0)]['isUseModernControls']=function(){const _0x2a0c58=_0x4855d9;return this[_0x2a0c58(0x5fc)]&&this[_0x2a0c58(0x5fc)][_0x2a0c58(0x3bc)]();},Scene_Item['prototype'][_0x4855d9(0x3dd)]=function(){const _0x4f50b1=_0x4855d9;return VisuMZ[_0x4f50b1(0x37f)]['Settings']['ItemScene'][_0x4f50b1(0x378)];},VisuMZ['ItemsEquipsCore'][_0x4855d9(0x39d)]=Scene_Item[_0x4855d9(0x3d0)]['create'],Scene_Item[_0x4855d9(0x3d0)][_0x4855d9(0x4e1)]=function(){const _0x1b2ea6=_0x4855d9;VisuMZ[_0x1b2ea6(0x37f)]['Scene_Item_create'][_0x1b2ea6(0x60d)](this),this[_0x1b2ea6(0x3bc)]()&&this['onCategoryOk']();},VisuMZ['ItemsEquipsCore']['Scene_Item_helpWindowRect']=Scene_Item[_0x4855d9(0x3d0)]['helpWindowRect'],Scene_Item['prototype'][_0x4855d9(0x401)]=function(){const _0x193391=_0x4855d9;return this[_0x193391(0x3dd)]()?this[_0x193391(0x266)]():VisuMZ[_0x193391(0x37f)][_0x193391(0x45d)][_0x193391(0x60d)](this);},Scene_Item[_0x4855d9(0x3d0)]['helpWindowRectItemsEquipsCore']=function(){const _0x241a50=_0x4855d9,_0x27eb1b=0x0,_0x48fd71=this[_0x241a50(0x5a6)](),_0x30aff8=Graphics[_0x241a50(0x4b8)],_0x4f5a6c=this['helpAreaHeight']();return new Rectangle(_0x27eb1b,_0x48fd71,_0x30aff8,_0x4f5a6c);},VisuMZ[_0x4855d9(0x37f)]['Scene_Item_createCategoryWindow']=Scene_Item[_0x4855d9(0x3d0)][_0x4855d9(0x58c)],Scene_Item[_0x4855d9(0x3d0)][_0x4855d9(0x58c)]=function(){const _0x34b06f=_0x4855d9;VisuMZ[_0x34b06f(0x37f)]['Scene_Item_createCategoryWindow']['call'](this),this[_0x34b06f(0x3bc)]()&&this[_0x34b06f(0x5d5)]();},Scene_Item[_0x4855d9(0x3d0)][_0x4855d9(0x5d5)]=function(){const _0x1821a1=_0x4855d9;delete this[_0x1821a1(0x5fc)][_0x1821a1(0x4b1)]['ok'],delete this[_0x1821a1(0x5fc)]['_handlers'][_0x1821a1(0x5aa)];},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x5b4)]=Scene_Item['prototype'][_0x4855d9(0x1e1)],Scene_Item[_0x4855d9(0x3d0)]['categoryWindowRect']=function(){const _0x59b51f=_0x4855d9;return this[_0x59b51f(0x3dd)]()?this[_0x59b51f(0x226)]():VisuMZ['ItemsEquipsCore'][_0x59b51f(0x5b4)]['call'](this);},Scene_Item['prototype'][_0x4855d9(0x226)]=function(){const _0x43fbb3=_0x4855d9,_0x5d82f8=0x0,_0x3f1c24=this[_0x43fbb3(0x2a1)](),_0x316d1d=Graphics[_0x43fbb3(0x4b8)],_0x347da0=this[_0x43fbb3(0x36f)](0x1,!![]);return new Rectangle(_0x5d82f8,_0x3f1c24,_0x316d1d,_0x347da0);},VisuMZ[_0x4855d9(0x37f)]['Scene_Item_createItemWindow']=Scene_Item[_0x4855d9(0x3d0)][_0x4855d9(0x42a)],Scene_Item[_0x4855d9(0x3d0)][_0x4855d9(0x42a)]=function(){const _0x577f99=_0x4855d9;VisuMZ[_0x577f99(0x37f)]['Scene_Item_createItemWindow']['call'](this),this[_0x577f99(0x3bc)]()&&this[_0x577f99(0x1fe)](),this['allowCreateStatusWindow']()&&this[_0x577f99(0x603)]();},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x518)]=Scene_Item[_0x4855d9(0x3d0)][_0x4855d9(0x5d0)],Scene_Item[_0x4855d9(0x3d0)][_0x4855d9(0x5d0)]=function(){const _0x4b54a9=_0x4855d9;if(this[_0x4b54a9(0x3dd)]())return this['itemWindowRectItemsEquipsCore']();else{const _0x26a901=VisuMZ[_0x4b54a9(0x37f)]['Scene_Item_itemWindowRect'][_0x4b54a9(0x60d)](this);return this['allowCreateStatusWindow']()&&this['adjustItemWidthByStatus']()&&(_0x26a901[_0x4b54a9(0x428)]-=this[_0x4b54a9(0x45a)]()),_0x26a901;}},Scene_Item[_0x4855d9(0x3d0)][_0x4855d9(0x361)]=function(){const _0x36fc32=_0x4855d9,_0x2e3751=this[_0x36fc32(0x39c)]()?this['statusWidth']():0x0,_0x35e275=this[_0x36fc32(0x5fc)]['y']+this['_categoryWindow']['height'],_0x409da3=Graphics[_0x36fc32(0x4b8)]-this[_0x36fc32(0x45a)](),_0x191232=this[_0x36fc32(0x2d3)]()-_0x35e275;return new Rectangle(_0x2e3751,_0x35e275,_0x409da3,_0x191232);},Scene_Item['prototype'][_0x4855d9(0x1fe)]=function(){const _0x5a3075=_0x4855d9;this[_0x5a3075(0x2be)]['setHandler'](_0x5a3075(0x5aa),this[_0x5a3075(0x4a8)][_0x5a3075(0x5cf)](this));},Scene_Item['prototype']['allowCreateStatusWindow']=function(){const _0x1c4cf3=_0x4855d9;return this[_0x1c4cf3(0x3dd)]()?!![]:VisuMZ[_0x1c4cf3(0x37f)][_0x1c4cf3(0x4e9)][_0x1c4cf3(0x323)][_0x1c4cf3(0x5e3)];},Scene_Item[_0x4855d9(0x3d0)][_0x4855d9(0x4e6)]=function(){const _0x5773df=_0x4855d9;return VisuMZ[_0x5773df(0x37f)][_0x5773df(0x4e9)][_0x5773df(0x323)][_0x5773df(0x470)];},Scene_Item[_0x4855d9(0x3d0)]['createStatusWindow']=function(){const _0x4a9867=_0x4855d9,_0x122320=this[_0x4a9867(0x216)]();this['_statusWindow']=new Window_ShopStatus(_0x122320),this['addWindow'](this[_0x4a9867(0x416)]),this[_0x4a9867(0x2be)][_0x4a9867(0x458)](this[_0x4a9867(0x416)]);const _0x2a10ac=VisuMZ[_0x4a9867(0x37f)][_0x4a9867(0x4e9)][_0x4a9867(0x323)][_0x4a9867(0x526)];this['_statusWindow']['setBackgroundType'](_0x2a10ac||0x0);},Scene_Item['prototype'][_0x4855d9(0x216)]=function(){const _0x492900=_0x4855d9;return this[_0x492900(0x3dd)]()?this[_0x492900(0x25f)]():VisuMZ[_0x492900(0x37f)][_0x492900(0x4e9)][_0x492900(0x323)][_0x492900(0x2af)][_0x492900(0x60d)](this);},Scene_Item['prototype'][_0x4855d9(0x25f)]=function(){const _0x8ad7ba=_0x4855d9,_0x12cdfb=this[_0x8ad7ba(0x45a)](),_0x3659c3=this[_0x8ad7ba(0x2be)][_0x8ad7ba(0x4be)],_0x1e3953=this[_0x8ad7ba(0x39c)]()?0x0:Graphics[_0x8ad7ba(0x4b8)]-this['statusWidth'](),_0x3b99cc=this['_itemWindow']['y'];return new Rectangle(_0x1e3953,_0x3b99cc,_0x12cdfb,_0x3659c3);},Scene_Item[_0x4855d9(0x3d0)][_0x4855d9(0x45a)]=function(){const _0x1c1d30=_0x4855d9;return Scene_Shop['prototype'][_0x1c1d30(0x45a)]();},Scene_Item[_0x4855d9(0x3d0)][_0x4855d9(0x59a)]=function(){const _0x22c116=_0x4855d9;if(!this[_0x22c116(0x60c)]())return![];if(!this[_0x22c116(0x3bc)]())return![];if(!this[_0x22c116(0x2be)])return![];if(!this[_0x22c116(0x2be)][_0x22c116(0x53c)])return![];return this['updatedLayoutStyle']()&&this[_0x22c116(0x3bc)]();},Scene_Item[_0x4855d9(0x3d0)][_0x4855d9(0x404)]=function(){const _0xe72788=_0x4855d9;if(this[_0xe72788(0x59a)]())return this[_0xe72788(0x2be)][_0xe72788(0x231)]()===0x1?TextManager[_0xe72788(0x5d6)](_0xe72788(0x37b),'right'):TextManager['getInputMultiButtonStrings'](_0xe72788(0x624),_0xe72788(0x430));return Scene_ItemBase[_0xe72788(0x3d0)][_0xe72788(0x404)][_0xe72788(0x60d)](this);},Scene_Item[_0x4855d9(0x3d0)][_0x4855d9(0x3f2)]=function(){const _0x177073=_0x4855d9;if(this[_0x177073(0x59a)]())return VisuMZ[_0x177073(0x37f)][_0x177073(0x4e9)]['ItemScene'][_0x177073(0x415)];return Scene_ItemBase[_0x177073(0x3d0)][_0x177073(0x3f2)][_0x177073(0x60d)](this);},Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x398)]=function(){const _0x21b00c=_0x4855d9;Scene_ItemBase[_0x21b00c(0x3d0)][_0x21b00c(0x398)][_0x21b00c(0x60d)](this),this[_0x21b00c(0x4d5)]();},Scene_Equip['prototype']['isBottomHelpMode']=function(){const _0x1ad683=_0x4855d9;if(ConfigManager[_0x1ad683(0x5b8)]&&ConfigManager[_0x1ad683(0x3b6)]!==undefined)return ConfigManager[_0x1ad683(0x3b6)];else{if(this[_0x1ad683(0x3dd)]())return this[_0x1ad683(0x60c)]()[_0x1ad683(0x325)](/LOWER/i);else Scene_MenuBase[_0x1ad683(0x3d0)]['isRightInputMode'][_0x1ad683(0x60d)](this);}},Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x39c)]=function(){const _0x4860d5=_0x4855d9;if(ConfigManager['uiMenuStyle']&&ConfigManager[_0x4860d5(0x2fb)]!==undefined)return ConfigManager[_0x4860d5(0x2fb)];else{if(this[_0x4860d5(0x3dd)]())return this[_0x4860d5(0x60c)]()[_0x4860d5(0x325)](/RIGHT/i);else Scene_MenuBase[_0x4860d5(0x3d0)][_0x4860d5(0x39c)][_0x4860d5(0x60d)](this);}},Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x60c)]=function(){const _0x5a468f=_0x4855d9;return VisuMZ['ItemsEquipsCore']['Settings']['EquipScene'][_0x5a468f(0x339)];},Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x3bc)]=function(){const _0xc97540=_0x4855d9;return this[_0xc97540(0x261)]&&this[_0xc97540(0x261)][_0xc97540(0x3bc)]();},Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x3dd)]=function(){const _0x49238c=_0x4855d9;return VisuMZ['ItemsEquipsCore'][_0x49238c(0x4e9)][_0x49238c(0x625)][_0x49238c(0x378)];},VisuMZ['ItemsEquipsCore']['Scene_Equip_create']=Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x4e1)],Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x4e1)]=function(){const _0x2f9da6=_0x4855d9;VisuMZ[_0x2f9da6(0x37f)][_0x2f9da6(0x258)][_0x2f9da6(0x60d)](this),this[_0x2f9da6(0x3bc)]()&&this[_0x2f9da6(0x4f6)]();},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x38b)]=Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x401)],Scene_Equip['prototype']['helpWindowRect']=function(){const _0x3f523f=_0x4855d9;return this[_0x3f523f(0x3dd)]()?this[_0x3f523f(0x266)]():VisuMZ[_0x3f523f(0x37f)][_0x3f523f(0x38b)][_0x3f523f(0x60d)](this);},Scene_Equip['prototype'][_0x4855d9(0x266)]=function(){const _0x39583b=_0x4855d9,_0x5b092c=0x0,_0x3ca16f=this['helpAreaTop'](),_0xe83b61=Graphics[_0x39583b(0x4b8)],_0x25ea0a=this[_0x39583b(0x2a4)]();return new Rectangle(_0x5b092c,_0x3ca16f,_0xe83b61,_0x25ea0a);},VisuMZ[_0x4855d9(0x37f)]['Scene_Equip_statusWindowRect']=Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x216)],Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x216)]=function(){const _0xa6af16=_0x4855d9;return this['isUseItemsEquipsCoreUpdatedLayout']()?this['statusWindowRectItemsEquipsCore']():VisuMZ['ItemsEquipsCore'][_0xa6af16(0x5ae)]['call'](this);},Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x25f)]=function(){const _0x59d4ff=_0x4855d9,_0x2a37ed=this['isRightInputMode']()?0x0:Graphics[_0x59d4ff(0x4b8)]-this[_0x59d4ff(0x45a)](),_0xaa2d4b=this[_0x59d4ff(0x2a1)](),_0x8c0acd=this[_0x59d4ff(0x45a)](),_0x14338a=this[_0x59d4ff(0x304)]();return new Rectangle(_0x2a37ed,_0xaa2d4b,_0x8c0acd,_0x14338a);},VisuMZ[_0x4855d9(0x37f)]['Scene_Equip_createCommandWindow']=Scene_Equip['prototype'][_0x4855d9(0x351)],Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x351)]=function(){const _0x3d15a4=_0x4855d9;VisuMZ['ItemsEquipsCore']['Scene_Equip_createCommandWindow'][_0x3d15a4(0x60d)](this);if(this[_0x3d15a4(0x3fc)])this[_0x3d15a4(0x261)][_0x3d15a4(0x35c)](this['_helpWindow']);},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x619)]=Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x28e)],Scene_Equip['prototype'][_0x4855d9(0x28e)]=function(){const _0x29c572=_0x4855d9;return this[_0x29c572(0x3dd)]()?this[_0x29c572(0x30d)]():VisuMZ[_0x29c572(0x37f)][_0x29c572(0x619)][_0x29c572(0x60d)](this);},Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x260)]=function(){const _0x4409d3=_0x4855d9,_0x2cbac5=VisuMZ['ItemsEquipsCore'][_0x4409d3(0x4e9)][_0x4409d3(0x625)];return _0x2cbac5[_0x4409d3(0x201)]||_0x2cbac5[_0x4409d3(0x451)];},Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x30d)]=function(){const _0x2665c0=_0x4855d9,_0x5a36d5=this[_0x2665c0(0x260)](),_0x270b6d=this[_0x2665c0(0x39c)]()?this[_0x2665c0(0x45a)]():0x0,_0x527d42=this['mainAreaTop'](),_0x440fa4=Graphics[_0x2665c0(0x4b8)]-this[_0x2665c0(0x45a)](),_0x541875=_0x5a36d5?this[_0x2665c0(0x36f)](0x1,!![]):0x0;return new Rectangle(_0x270b6d,_0x527d42,_0x440fa4,_0x541875);},VisuMZ[_0x4855d9(0x37f)]['Scene_Equip_createSlotWindow']=Scene_Equip[_0x4855d9(0x3d0)]['createSlotWindow'],Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x4ef)]=function(){const _0x9bac52=_0x4855d9;VisuMZ['ItemsEquipsCore'][_0x9bac52(0x522)][_0x9bac52(0x60d)](this),this['isUseModernControls']()&&this[_0x9bac52(0x244)]();},VisuMZ['ItemsEquipsCore'][_0x4855d9(0x4e0)]=Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x5b2)],Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x5b2)]=function(){const _0x253051=_0x4855d9;return this[_0x253051(0x3dd)]()?this[_0x253051(0x612)]():VisuMZ[_0x253051(0x37f)][_0x253051(0x4e0)]['call'](this);},Scene_Equip[_0x4855d9(0x3d0)]['slotWindowRectItemsEquipsCore']=function(){const _0x24a07c=_0x4855d9,_0x3aea60=this[_0x24a07c(0x28e)](),_0x43d064=this['isRightInputMode']()?this['statusWidth']():0x0,_0x42dfd4=_0x3aea60['y']+_0x3aea60[_0x24a07c(0x4be)],_0x586e41=Graphics[_0x24a07c(0x4b8)]-this[_0x24a07c(0x45a)](),_0x5127a3=this['mainAreaHeight']()-_0x3aea60[_0x24a07c(0x4be)];return new Rectangle(_0x43d064,_0x42dfd4,_0x586e41,_0x5127a3);},VisuMZ['ItemsEquipsCore']['Scene_Equip_itemWindowRect']=Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x5d0)],Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x5d0)]=function(){const _0x55f3ad=_0x4855d9;return this[_0x55f3ad(0x3dd)]()?this['slotWindowRect']():VisuMZ['ItemsEquipsCore'][_0x55f3ad(0x46a)][_0x55f3ad(0x60d)](this);},Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x45a)]=function(){const _0x366a8b=_0x4855d9;return this['isUseItemsEquipsCoreUpdatedLayout']()?this[_0x366a8b(0x23f)]():VisuMZ[_0x366a8b(0x37f)][_0x366a8b(0x4e9)][_0x366a8b(0x625)][_0x366a8b(0x55b)];},Scene_Equip['prototype'][_0x4855d9(0x23f)]=function(){const _0x12bcbb=_0x4855d9;return Math[_0x12bcbb(0x4e7)](Graphics[_0x12bcbb(0x4b8)]/0x2);},Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x244)]=function(){const _0x417419=_0x4855d9;this['_slotWindow'][_0x417419(0x271)]('cancel',this[_0x417419(0x4a8)][_0x417419(0x5cf)](this)),this[_0x417419(0x441)]['setHandler'](_0x417419(0x430),this[_0x417419(0x40d)]['bind'](this)),this[_0x417419(0x441)][_0x417419(0x271)]('pageup',this[_0x417419(0x29f)][_0x417419(0x5cf)](this));},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x2f9)]=Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x4f6)],Scene_Equip[_0x4855d9(0x3d0)]['commandEquip']=function(){const _0x3dbe52=_0x4855d9;this[_0x3dbe52(0x3bc)]()&&(this[_0x3dbe52(0x261)][_0x3dbe52(0x426)](),this[_0x3dbe52(0x261)][_0x3dbe52(0x411)]()),VisuMZ['ItemsEquipsCore'][_0x3dbe52(0x2f9)][_0x3dbe52(0x60d)](this);},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x601)]=Scene_Equip[_0x4855d9(0x3d0)]['onSlotOk'],Scene_Equip[_0x4855d9(0x3d0)]['onSlotOk']=function(){const _0x3a0df0=_0x4855d9;this[_0x3a0df0(0x441)][_0x3a0df0(0x42b)]()>=0x0?(VisuMZ[_0x3a0df0(0x37f)][_0x3a0df0(0x601)][_0x3a0df0(0x60d)](this),this['onSlotOkAutoSelect']()):(this[_0x3a0df0(0x441)]['smoothSelect'](0x0),this[_0x3a0df0(0x441)][_0x3a0df0(0x248)]());},Scene_Equip[_0x4855d9(0x3d0)]['onSlotOkAutoSelect']=function(){const _0x550772=_0x4855d9;this[_0x550772(0x2be)]['refresh']();const _0x3c5ae7=this[_0x550772(0x441)][_0x550772(0x42c)](),_0x27ca15=this[_0x550772(0x2be)][_0x550772(0x554)][_0x550772(0x3d8)](_0x3c5ae7),_0xdbb3f8=Math[_0x550772(0x4e7)](this[_0x550772(0x2be)][_0x550772(0x472)]()/0x2)-0x1;this['_itemWindow'][_0x550772(0x349)](_0x27ca15>=0x0?_0x27ca15:0x0),this[_0x550772(0x2be)][_0x550772(0x265)]>0x1&&(this[_0x550772(0x2be)][_0x550772(0x265)]=0x1,this[_0x550772(0x2be)][_0x550772(0x3df)]()),this[_0x550772(0x2be)][_0x550772(0x3e6)](this[_0x550772(0x2be)][_0x550772(0x42b)]()-_0xdbb3f8);},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x280)]=Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x4a4)],Scene_Equip['prototype']['onSlotCancel']=function(){const _0x219c32=_0x4855d9;VisuMZ[_0x219c32(0x37f)][_0x219c32(0x280)][_0x219c32(0x60d)](this),this[_0x219c32(0x3bc)]()&&(this[_0x219c32(0x261)][_0x219c32(0x349)](0x0),this[_0x219c32(0x441)][_0x219c32(0x411)]());},VisuMZ[_0x4855d9(0x37f)]['Scene_Equip_onActorChange']=Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x5f2)],Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x5f2)]=function(){const _0x3f1749=_0x4855d9;VisuMZ[_0x3f1749(0x37f)][_0x3f1749(0x556)][_0x3f1749(0x60d)](this),this[_0x3f1749(0x3bc)]()&&(this[_0x3f1749(0x261)][_0x3f1749(0x411)](),this[_0x3f1749(0x261)][_0x3f1749(0x426)](),this[_0x3f1749(0x441)][_0x3f1749(0x349)](0x0),this[_0x3f1749(0x441)][_0x3f1749(0x248)]());},Scene_Equip[_0x4855d9(0x3d0)]['buttonAssistSlotWindowShift']=function(){const _0x2b9612=_0x4855d9;if(!this[_0x2b9612(0x441)])return![];if(!this[_0x2b9612(0x441)][_0x2b9612(0x53c)])return![];return this[_0x2b9612(0x441)][_0x2b9612(0x289)]();},Scene_Equip['prototype'][_0x4855d9(0x4a6)]=function(){const _0x604365=_0x4855d9;if(this[_0x604365(0x524)]())return TextManager[_0x604365(0x5e4)]('shift');return Scene_MenuBase['prototype'][_0x604365(0x4a6)][_0x604365(0x60d)](this);},Scene_Equip['prototype']['buttonAssistText3']=function(){const _0x2031a1=_0x4855d9;if(this[_0x2031a1(0x524)]())return VisuMZ[_0x2031a1(0x37f)]['Settings'][_0x2031a1(0x625)]['buttonAssistRemove'];return Scene_MenuBase[_0x2031a1(0x3d0)]['buttonAssistText3'][_0x2031a1(0x60d)](this);},Scene_Equip[_0x4855d9(0x3d0)][_0x4855d9(0x22d)]=function(){const _0x1b6e43=_0x4855d9;if(this['buttonAssistSlotWindowShift']())return this[_0x1b6e43(0x34e)]['width']/0x5/-0x3;return Scene_MenuBase[_0x1b6e43(0x3d0)][_0x1b6e43(0x22d)][_0x1b6e43(0x60d)](this);},Scene_Equip['prototype']['popScene']=function(){const _0x136cf6=_0x4855d9;SceneManager[_0x136cf6(0x53a)]();},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x24b)]=Scene_Load['prototype'][_0x4855d9(0x52e)],Scene_Load[_0x4855d9(0x3d0)][_0x4855d9(0x52e)]=function(){const _0x2f6d15=_0x4855d9;VisuMZ[_0x2f6d15(0x37f)][_0x2f6d15(0x24b)][_0x2f6d15(0x60d)](this),this['refreshActorEquipSlotsIfUpdated']();},Scene_Load[_0x4855d9(0x3d0)][_0x4855d9(0x1e7)]=function(){const _0x5266d9=_0x4855d9;if($gameSystem[_0x5266d9(0x452)]()!==$dataSystem['versionId'])for(const _0x3a82c9 of $gameActors['_data']){if(_0x3a82c9)_0x3a82c9['prepareNewEquipSlotsOnLoad']();}},Scene_Shop['prototype'][_0x4855d9(0x62a)]=function(){const _0x15c222=_0x4855d9;if(ConfigManager[_0x15c222(0x5b8)]&&ConfigManager[_0x15c222(0x3b6)]!==undefined)return ConfigManager[_0x15c222(0x3b6)];else{if(this[_0x15c222(0x3dd)]())return this['updatedLayoutStyle']()[_0x15c222(0x325)](/LOWER/i);else Scene_MenuBase[_0x15c222(0x3d0)][_0x15c222(0x39c)][_0x15c222(0x60d)](this);}},Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x39c)]=function(){const _0x2a4e69=_0x4855d9;if(ConfigManager['uiMenuStyle']&&ConfigManager[_0x2a4e69(0x2fb)]!==undefined)return ConfigManager['uiInputPosition'];else{if(this[_0x2a4e69(0x3dd)]())return this['updatedLayoutStyle']()['match'](/RIGHT/i);else Scene_MenuBase['prototype'][_0x2a4e69(0x39c)]['call'](this);}},Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x60c)]=function(){const _0x4fee80=_0x4855d9;return VisuMZ[_0x4fee80(0x37f)][_0x4fee80(0x4e9)][_0x4fee80(0x486)][_0x4fee80(0x339)];},Scene_Shop['prototype'][_0x4855d9(0x3bc)]=function(){const _0x2a9d5e=_0x4855d9;return this['_categoryWindow']&&this[_0x2a9d5e(0x5fc)][_0x2a9d5e(0x3bc)]();},Scene_Shop['prototype'][_0x4855d9(0x3dd)]=function(){const _0x3f8928=_0x4855d9;return VisuMZ[_0x3f8928(0x37f)]['Settings'][_0x3f8928(0x486)][_0x3f8928(0x378)];},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x21c)]=Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x229)],Scene_Shop[_0x4855d9(0x3d0)]['prepare']=function(_0x65ff24,_0x2db1f4){const _0x99145b=_0x4855d9;_0x65ff24=VisuMZ[_0x99145b(0x37f)][_0x99145b(0x46e)](_0x65ff24),VisuMZ['ItemsEquipsCore']['Scene_Shop_prepare'][_0x99145b(0x60d)](this,_0x65ff24,_0x2db1f4),this['adjustHiddenShownGoods']();},Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x3d1)]=function(){const _0x5b066e=_0x4855d9;this[_0x5b066e(0x5be)]=0x0;const _0x35bf39=[];for(const _0x3999a5 of this['_goods']){this[_0x5b066e(0x24f)](_0x3999a5)?this[_0x5b066e(0x5be)]++:_0x35bf39[_0x5b066e(0x505)](_0x3999a5);}for(const _0x47a4f9 of _0x35bf39){this[_0x5b066e(0x55d)][_0x5b066e(0x50e)](_0x47a4f9);}},Scene_Shop[_0x4855d9(0x3d0)]['isGoodShown']=function(_0x52a0de){if(_0x52a0de[0x0]>0x2||_0x52a0de[0x0]<0x0)return![];const _0x29db1d=[$dataItems,$dataWeapons,$dataArmors][_0x52a0de[0x0]][_0x52a0de[0x1]];if(!_0x29db1d)return![];return!![];},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x4ec)]=Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x4e1)],Scene_Shop[_0x4855d9(0x3d0)]['create']=function(){const _0x145d05=_0x4855d9;VisuMZ[_0x145d05(0x37f)]['Scene_Shop_create'][_0x145d05(0x60d)](this),this['isUseItemsEquipsCoreUpdatedLayout']()&&this[_0x145d05(0x326)](),this[_0x145d05(0x37d)]();},Scene_Shop[_0x4855d9(0x3d0)]['postCreateItemsEquipsCore']=function(){const _0x5663bc=_0x4855d9;this[_0x5663bc(0x583)][_0x5663bc(0x496)](),this[_0x5663bc(0x205)]['show'](),this[_0x5663bc(0x205)]['deselect'](),this[_0x5663bc(0x416)][_0x5663bc(0x2e3)]();},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x595)]=Scene_Shop[_0x4855d9(0x3d0)]['helpWindowRect'],Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x401)]=function(){const _0x1b8e60=_0x4855d9;return this[_0x1b8e60(0x3dd)]()?this['helpWindowRectItemsEquipsCore']():VisuMZ[_0x1b8e60(0x37f)][_0x1b8e60(0x595)][_0x1b8e60(0x60d)](this);},Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x266)]=function(){const _0x33d1a4=0x0,_0x5cbb5a=this['helpAreaTop'](),_0x2d5d54=Graphics['boxWidth'],_0x41bbd3=this['helpAreaHeight']();return new Rectangle(_0x33d1a4,_0x5cbb5a,_0x2d5d54,_0x41bbd3);},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x57c)]=Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x272)],Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x272)]=function(){const _0x3233a6=_0x4855d9;return this[_0x3233a6(0x3dd)]()?this[_0x3233a6(0x4cc)]():VisuMZ[_0x3233a6(0x37f)][_0x3233a6(0x57c)][_0x3233a6(0x60d)](this);},Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x4cc)]=function(){const _0xa7fb79=_0x4855d9,_0xaef726=this['mainCommandWidth'](),_0x40bd7e=this[_0xa7fb79(0x36f)](0x1,!![]),_0x211983=this[_0xa7fb79(0x39c)]()?0x0:Graphics[_0xa7fb79(0x4b8)]-_0xaef726,_0x4f7e50=this[_0xa7fb79(0x2a1)]();return new Rectangle(_0x211983,_0x4f7e50,_0xaef726,_0x40bd7e);},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x604)]=Scene_Shop['prototype'][_0x4855d9(0x28e)],Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x28e)]=function(){const _0x175546=_0x4855d9;return this[_0x175546(0x3dd)]()?this[_0x175546(0x30d)]():VisuMZ['ItemsEquipsCore']['Scene_Shop_commandWindowRect']['call'](this);},Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x30d)]=function(){const _0x3a8b0a=_0x4855d9,_0xfc65fa=this[_0x3a8b0a(0x39c)]()?this[_0x3a8b0a(0x3a1)]():0x0,_0x270e5a=this[_0x3a8b0a(0x2a1)](),_0x55acc1=Graphics[_0x3a8b0a(0x4b8)]-this[_0x3a8b0a(0x3a1)](),_0x41d87d=this[_0x3a8b0a(0x36f)](0x1,!![]);return new Rectangle(_0xfc65fa,_0x270e5a,_0x55acc1,_0x41d87d);},VisuMZ['ItemsEquipsCore'][_0x4855d9(0x1f1)]=Scene_Shop[_0x4855d9(0x3d0)]['numberWindowRect'],Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x42f)]=function(){const _0x128b03=_0x4855d9;return this[_0x128b03(0x3dd)]()?this[_0x128b03(0x41b)]():VisuMZ['ItemsEquipsCore'][_0x128b03(0x1f1)][_0x128b03(0x60d)](this);},Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x41b)]=function(){const _0x457610=_0x4855d9,_0xe7e85a=this['_commandWindow']['y']+this[_0x457610(0x261)][_0x457610(0x4be)],_0x41df07=Graphics[_0x457610(0x4b8)]-this[_0x457610(0x45a)](),_0x47db23=this['isRightInputMode']()?Graphics['boxWidth']-_0x41df07:0x0,_0x38c02e=this[_0x457610(0x304)]()-this[_0x457610(0x261)][_0x457610(0x4be)];return new Rectangle(_0x47db23,_0xe7e85a,_0x41df07,_0x38c02e);},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x56e)]=Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x216)],Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x216)]=function(){const _0x4f44c3=_0x4855d9;return this[_0x4f44c3(0x3dd)]()?this['statusWindowRectItemsEquipsCore']():VisuMZ[_0x4f44c3(0x37f)][_0x4f44c3(0x56e)][_0x4f44c3(0x60d)](this);},Scene_Shop[_0x4855d9(0x3d0)]['statusWindowRectItemsEquipsCore']=function(){const _0x4cf783=_0x4855d9,_0x17a09f=this[_0x4cf783(0x45a)](),_0x480307=this[_0x4cf783(0x304)]()-this['_commandWindow'][_0x4cf783(0x4be)],_0x230d44=this[_0x4cf783(0x39c)]()?0x0:Graphics[_0x4cf783(0x4b8)]-_0x17a09f,_0x298f09=this[_0x4cf783(0x261)]['y']+this[_0x4cf783(0x261)]['height'];return new Rectangle(_0x230d44,_0x298f09,_0x17a09f,_0x480307);},VisuMZ['ItemsEquipsCore']['Scene_Shop_buyWindowRect']=Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x27f)],Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x27f)]=function(){const _0xfbafa=_0x4855d9;return this[_0xfbafa(0x3dd)]()?this[_0xfbafa(0x2d1)]():VisuMZ[_0xfbafa(0x37f)][_0xfbafa(0x4b3)][_0xfbafa(0x60d)](this);},Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x2d1)]=function(){const _0x174dcd=_0x4855d9,_0x58acda=this['_commandWindow']['y']+this[_0x174dcd(0x261)][_0x174dcd(0x4be)],_0x540a24=Graphics[_0x174dcd(0x4b8)]-this[_0x174dcd(0x45a)](),_0x1960dc=this[_0x174dcd(0x304)]()-this[_0x174dcd(0x261)]['height'],_0x6bb75b=this['isRightInputMode']()?Graphics[_0x174dcd(0x4b8)]-_0x540a24:0x0;return new Rectangle(_0x6bb75b,_0x58acda,_0x540a24,_0x1960dc);},VisuMZ[_0x4855d9(0x37f)]['Scene_Shop_createCategoryWindow']=Scene_Shop[_0x4855d9(0x3d0)]['createCategoryWindow'],Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x58c)]=function(){const _0xe207f8=_0x4855d9;VisuMZ[_0xe207f8(0x37f)][_0xe207f8(0x397)][_0xe207f8(0x60d)](this),this['isUseModernControls']()&&this[_0xe207f8(0x5d5)]();},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x23b)]=Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x1e1)],Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x1e1)]=function(){const _0x587119=_0x4855d9;return this[_0x587119(0x3dd)]()?this[_0x587119(0x226)]():VisuMZ[_0x587119(0x37f)][_0x587119(0x23b)][_0x587119(0x60d)](this);},Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x226)]=function(){const _0x52dba3=_0x4855d9,_0x1f8496=this[_0x52dba3(0x261)]['y'],_0x36665b=this[_0x52dba3(0x261)][_0x52dba3(0x428)],_0x21b6cf=this['calcWindowHeight'](0x1,!![]),_0x2c83a8=this[_0x52dba3(0x39c)]()?Graphics[_0x52dba3(0x4b8)]-_0x36665b:0x0;return new Rectangle(_0x2c83a8,_0x1f8496,_0x36665b,_0x21b6cf);},Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x5d5)]=function(){const _0x46c12b=_0x4855d9;delete this[_0x46c12b(0x5fc)][_0x46c12b(0x4b1)]['ok'],delete this[_0x46c12b(0x5fc)][_0x46c12b(0x4b1)][_0x46c12b(0x5aa)];},VisuMZ[_0x4855d9(0x37f)]['Scene_Shop_createSellWindow']=Scene_Shop[_0x4855d9(0x3d0)]['createSellWindow'],Scene_Shop[_0x4855d9(0x3d0)]['createSellWindow']=function(){const _0x361ad9=_0x4855d9;VisuMZ[_0x361ad9(0x37f)][_0x361ad9(0x29b)]['call'](this),this[_0x361ad9(0x3dd)]()&&this[_0x361ad9(0x560)]();},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x393)]=Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x58d)],Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x58d)]=function(){const _0x4f491f=_0x4855d9;return this[_0x4f491f(0x3dd)]()?this[_0x4f491f(0x2c2)]():VisuMZ[_0x4f491f(0x37f)]['Scene_Shop_sellWindowRect']['call'](this);},Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x2c2)]=function(){const _0x203d05=_0x4855d9,_0x17691b=this[_0x203d05(0x5fc)]['y']+this[_0x203d05(0x5fc)][_0x203d05(0x4be)],_0x4a73ee=Graphics[_0x203d05(0x4b8)]-this['statusWidth'](),_0xab0183=this['mainAreaHeight']()-this['_categoryWindow']['height'],_0x1a4697=this[_0x203d05(0x39c)]()?Graphics[_0x203d05(0x4b8)]-_0x4a73ee:0x0;return new Rectangle(_0x1a4697,_0x17691b,_0x4a73ee,_0xab0183);},Scene_Shop['prototype']['postCreateSellWindowItemsEquipsCore']=function(){const _0x50cc88=_0x4855d9;this[_0x50cc88(0x21d)][_0x50cc88(0x458)](this[_0x50cc88(0x416)]);},Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x45a)]=function(){const _0x58fc42=_0x4855d9;return VisuMZ['ItemsEquipsCore'][_0x58fc42(0x4e9)][_0x58fc42(0x1eb)]['Width'];},VisuMZ[_0x4855d9(0x37f)]['Scene_Shop_activateSellWindow']=Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x217)],Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x217)]=function(){const _0x545d50=_0x4855d9;VisuMZ[_0x545d50(0x37f)][_0x545d50(0x2c4)][_0x545d50(0x60d)](this),this['isUseItemsEquipsCoreUpdatedLayout']()&&this['_statusWindow'][_0x545d50(0x2e3)](),this[_0x545d50(0x21d)]['updateHelp']();},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x563)]=Scene_Shop['prototype'][_0x4855d9(0x3f6)],Scene_Shop['prototype'][_0x4855d9(0x3f6)]=function(){const _0x1759c5=_0x4855d9;VisuMZ[_0x1759c5(0x37f)][_0x1759c5(0x563)]['call'](this),this[_0x1759c5(0x3dd)]()&&this[_0x1759c5(0x334)]();},Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x334)]=function(){const _0x10d82e=_0x4855d9;this[_0x10d82e(0x36d)]=this['_buyWindowLastIndex']||0x0,this['_buyWindow'][_0x10d82e(0x349)](this['_buyWindowLastIndex']);},VisuMZ[_0x4855d9(0x37f)]['Scene_Shop_commandSell']=Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x5f3)],Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x5f3)]=function(){const _0xc80d00=_0x4855d9;VisuMZ[_0xc80d00(0x37f)][_0xc80d00(0x44b)][_0xc80d00(0x60d)](this),this[_0xc80d00(0x3dd)]()&&this[_0xc80d00(0x5f8)](),this[_0xc80d00(0x3bc)]()&&(this[_0xc80d00(0x5fc)][_0xc80d00(0x349)](0x0),this[_0xc80d00(0x53f)]());},Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x5f8)]=function(){const _0x58d9ca=_0x4855d9;this[_0x58d9ca(0x205)][_0x58d9ca(0x496)](),this['_commandWindow'][_0x58d9ca(0x496)]();},VisuMZ[_0x4855d9(0x37f)]['Scene_Shop_onBuyCancel']=Scene_Shop['prototype']['onBuyCancel'],Scene_Shop['prototype'][_0x4855d9(0x477)]=function(){const _0x289cf0=_0x4855d9;VisuMZ[_0x289cf0(0x37f)][_0x289cf0(0x3ce)][_0x289cf0(0x60d)](this),this[_0x289cf0(0x3dd)]()&&this[_0x289cf0(0x3e4)]();},Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x3e4)]=function(){const _0x556635=_0x4855d9;this[_0x556635(0x36d)]=this[_0x556635(0x205)][_0x556635(0x42b)](),this[_0x556635(0x205)][_0x556635(0x2e3)](),this[_0x556635(0x205)]['deselect'](),this[_0x556635(0x205)][_0x556635(0x394)](0x0,0x0),this[_0x556635(0x416)][_0x556635(0x2e3)](),this['_dummyWindow']['hide']();},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x277)]=Scene_Shop[_0x4855d9(0x3d0)]['onCategoryCancel'],Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x497)]=function(){const _0x43c9c9=_0x4855d9;VisuMZ['ItemsEquipsCore']['Scene_Shop_onCategoryCancel'][_0x43c9c9(0x60d)](this),this[_0x43c9c9(0x3dd)]()&&this['onCategoryCancelItemsEquipsCore']();},Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x425)]=function(){const _0x3ea522=_0x4855d9;this[_0x3ea522(0x205)][_0x3ea522(0x2e3)](),this[_0x3ea522(0x261)][_0x3ea522(0x2e3)]();},VisuMZ['ItemsEquipsCore'][_0x4855d9(0x2bf)]=Scene_Shop['prototype'][_0x4855d9(0x510)],Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x510)]=function(){const _0x535c82=_0x4855d9;$gameTemp[_0x535c82(0x623)]=!![],VisuMZ['ItemsEquipsCore'][_0x535c82(0x2bf)]['call'](this),$gameTemp[_0x535c82(0x623)]=![],this['_item']=this[_0x535c82(0x205)][_0x535c82(0x42c)]();},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x3b3)]=Scene_Shop['prototype']['buyingPrice'],Scene_Shop[_0x4855d9(0x3d0)]['buyingPrice']=function(){const _0x4b02fd=_0x4855d9;$gameTemp[_0x4b02fd(0x623)]=!![],this[_0x4b02fd(0x1de)]=this['_buyWindow']['item']();const _0x45b502=VisuMZ[_0x4b02fd(0x37f)][_0x4b02fd(0x3b3)][_0x4b02fd(0x60d)](this);return $gameTemp[_0x4b02fd(0x623)]=![],this['_item']=this[_0x4b02fd(0x205)][_0x4b02fd(0x42c)](),_0x45b502;},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x44a)]=Scene_Shop[_0x4855d9(0x3d0)]['onSellOk'],Scene_Shop['prototype'][_0x4855d9(0x2ec)]=function(){const _0x10214e=_0x4855d9;VisuMZ[_0x10214e(0x37f)][_0x10214e(0x44a)][_0x10214e(0x60d)](this),this[_0x10214e(0x3dd)]()&&this[_0x10214e(0x270)]();},Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x270)]=function(){const _0x4e5496=_0x4855d9;this[_0x4e5496(0x5fc)][_0x4e5496(0x2e3)]();},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x56a)]=Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x47d)],Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x47d)]=function(){const _0x115da6=_0x4855d9;VisuMZ[_0x115da6(0x37f)][_0x115da6(0x56a)]['call'](this),this[_0x115da6(0x3bc)]()&&this[_0x115da6(0x497)](),this[_0x115da6(0x3dd)]()&&this[_0x115da6(0x583)][_0x115da6(0x496)]();},Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x2cc)]=function(_0x505d5d){const _0x4a94d1=_0x4855d9,_0x798948=this[_0x4a94d1(0x1de)];this[_0x4a94d1(0x1de)]=_0x505d5d;const _0xc20149=this[_0x4a94d1(0x233)]();return this['_item']=_0x798948,_0xc20149;},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x43b)]=Scene_Shop['prototype'][_0x4855d9(0x233)],Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x233)]=function(){const _0x33a9f7=_0x4855d9;let _0x1f3d5b=this[_0x33a9f7(0x5e7)]();const _0x382250=this[_0x33a9f7(0x1de)];return _0x1f3d5b=VisuMZ[_0x33a9f7(0x37f)]['Settings'][_0x33a9f7(0x486)]['SellPriceJS'][_0x33a9f7(0x60d)](this,_0x382250,_0x1f3d5b),_0x1f3d5b;},Scene_Shop['prototype']['determineBaseSellingPrice']=function(){const _0x4a3201=_0x4855d9;let _0x3b7624=this['_item'][_0x4a3201(0x448)];if(!this[_0x4a3201(0x1de)])return 0x0;else{if(this[_0x4a3201(0x1de)][_0x4a3201(0x37a)][_0x4a3201(0x325)](/<JS SELL PRICE>\s*([\s\S]*)\s*<\/JS SELL PRICE>/i)){const _0x5850a1=String(RegExp['$1']);window[_0x4a3201(0x42c)]=this[_0x4a3201(0x1de)],window[_0x4a3201(0x448)]=_0x3b7624*this[_0x4a3201(0x4ac)]();try{eval(_0x5850a1);}catch(_0x18bbc9){if($gameTemp['isPlaytest']())console['log'](_0x18bbc9);}let _0x514e14=window[_0x4a3201(0x448)];window['item']=undefined,window['price']=undefined;if(isNaN(_0x514e14))_0x514e14=0x0;return Math[_0x4a3201(0x4e7)](_0x514e14);}else return this[_0x4a3201(0x1de)]['note'][_0x4a3201(0x325)](/<SELL PRICE:[ ](\d+)>/i)?parseInt(RegExp['$1']):Math[_0x4a3201(0x4e7)](this[_0x4a3201(0x23e)]());}},Scene_Shop['prototype']['baseSellingPrice']=function(){const _0x1f5917=_0x4855d9;return this[_0x1f5917(0x1de)][_0x1f5917(0x448)]*this[_0x1f5917(0x4ac)]();},Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x4ac)]=function(){const _0x69406c=_0x4855d9;return VisuMZ[_0x69406c(0x37f)][_0x69406c(0x4e9)][_0x69406c(0x486)][_0x69406c(0x4ed)];},Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x59a)]=function(){const _0x5c451b=_0x4855d9;if(!this['updatedLayoutStyle']())return![];if(!this['isUseModernControls']())return![];if(!this[_0x5c451b(0x21d)])return![];if(!this[_0x5c451b(0x21d)]['active'])return![];return this[_0x5c451b(0x60c)]()&&this[_0x5c451b(0x3bc)]();},Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x404)]=function(){const _0xd208c0=_0x4855d9;if(this[_0xd208c0(0x59a)]())return this[_0xd208c0(0x21d)][_0xd208c0(0x231)]()===0x1?TextManager['getInputMultiButtonStrings'](_0xd208c0(0x37b),_0xd208c0(0x4d8)):TextManager[_0xd208c0(0x5d6)](_0xd208c0(0x624),'pagedown');else{if(this[_0xd208c0(0x313)]&&this['_numberWindow'][_0xd208c0(0x53c)])return TextManager[_0xd208c0(0x5d6)](_0xd208c0(0x37b),'right');}return Scene_MenuBase['prototype']['buttonAssistKey1'][_0xd208c0(0x60d)](this);},Scene_Shop['prototype'][_0x4855d9(0x4ce)]=function(){const _0x397c8b=_0x4855d9;if(this[_0x397c8b(0x313)]&&this['_numberWindow'][_0x397c8b(0x53c)])return TextManager[_0x397c8b(0x5d6)]('up',_0x397c8b(0x506));return Scene_MenuBase[_0x397c8b(0x3d0)][_0x397c8b(0x4ce)][_0x397c8b(0x60d)](this);},Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x3f2)]=function(){const _0xc2c993=_0x4855d9;if(this[_0xc2c993(0x59a)]())return VisuMZ[_0xc2c993(0x37f)][_0xc2c993(0x4e9)][_0xc2c993(0x323)][_0xc2c993(0x415)];else{if(this[_0xc2c993(0x313)]&&this['_numberWindow'][_0xc2c993(0x53c)])return VisuMZ[_0xc2c993(0x37f)]['Settings'][_0xc2c993(0x486)]['buttonAssistSmallIncrement'];}return Scene_MenuBase[_0xc2c993(0x3d0)][_0xc2c993(0x3f2)][_0xc2c993(0x60d)](this);},Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x4e2)]=function(){const _0x2c1dc2=_0x4855d9;if(this[_0x2c1dc2(0x313)]&&this['_numberWindow'][_0x2c1dc2(0x53c)])return VisuMZ[_0x2c1dc2(0x37f)][_0x2c1dc2(0x4e9)][_0x2c1dc2(0x486)][_0x2c1dc2(0x2b0)];return Scene_MenuBase[_0x2c1dc2(0x3d0)][_0x2c1dc2(0x4e2)][_0x2c1dc2(0x60d)](this);},Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x37d)]=function(){const _0x35c7d3=_0x4855d9;if(!SceneManager[_0x35c7d3(0x555)]())return;const _0x433727=VisuMZ[_0x35c7d3(0x37f)][_0x35c7d3(0x4e9)][_0x35c7d3(0x486)];_0x433727['SwitchBuy']&&$gameSwitches[_0x35c7d3(0x5b6)](_0x433727[_0x35c7d3(0x3ff)],![]),_0x433727['SwitchSell']&&$gameSwitches[_0x35c7d3(0x5b6)](_0x433727[_0x35c7d3(0x30a)],![]);},VisuMZ['ItemsEquipsCore'][_0x4855d9(0x5a9)]=Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x1e3)],Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x1e3)]=function(_0x5a77d4){const _0x10c6a7=_0x4855d9;VisuMZ[_0x10c6a7(0x37f)][_0x10c6a7(0x5a9)][_0x10c6a7(0x60d)](this,_0x5a77d4),this[_0x10c6a7(0x2cb)](this[_0x10c6a7(0x1de)],_0x5a77d4);if(_0x5a77d4<=0x0)return;const _0x105d21=VisuMZ['ItemsEquipsCore'][_0x10c6a7(0x4e9)][_0x10c6a7(0x486)];_0x105d21[_0x10c6a7(0x3ff)]&&$gameSwitches['setValue'](_0x105d21[_0x10c6a7(0x3ff)],!![]),this[_0x10c6a7(0x205)]['refresh'](),this[_0x10c6a7(0x21d)]['refresh']();},Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x2cb)]=function(_0x4dd2cc,_0x5a0b6c){const _0x442721=_0x4855d9;this[_0x442721(0x257)](_0x4dd2cc,_0x5a0b6c),$gameParty[_0x442721(0x40b)](_0x4dd2cc,_0x5a0b6c),$gameParty['addShopTrackingGoldBuy'](_0x5a0b6c*this['buyingPrice']());},Scene_Shop[_0x4855d9(0x3d0)]['processShopCondListingOnBuyItem']=function(_0x5d3c7a,_0x44124d){const _0x349552=_0x4855d9;if(!_0x5d3c7a)return;if(!_0x44124d)return;const _0x11466a=VisuMZ[_0x349552(0x37f)][_0x349552(0x20e)],_0xc1ac4d=_0x5d3c7a[_0x349552(0x37a)]||'';if(_0xc1ac4d[_0x349552(0x325)](_0x11466a[_0x349552(0x438)])){const _0x365cd7=String(RegExp['$1'])[_0x349552(0x4fc)](',')[_0x349552(0x5bd)](_0x5d16da=>Number(_0x5d16da));for(const _0x32fb44 of _0x365cd7){$gameSwitches[_0x349552(0x5b6)](_0x32fb44,!![]);}}if(_0xc1ac4d[_0x349552(0x325)](_0x11466a[_0x349552(0x36c)])){const _0x4d2d0e=String(RegExp['$1'])[_0x349552(0x4fc)](',')[_0x349552(0x5bd)](_0x3ac6a3=>Number(_0x3ac6a3));for(const _0x3ddadc of _0x4d2d0e){$gameSwitches[_0x349552(0x5b6)](_0x3ddadc,![]);}}},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x402)]=Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x35d)],Scene_Shop[_0x4855d9(0x3d0)][_0x4855d9(0x35d)]=function(_0x235806){const _0x2dba02=_0x4855d9;VisuMZ[_0x2dba02(0x37f)][_0x2dba02(0x402)][_0x2dba02(0x60d)](this,_0x235806),this[_0x2dba02(0x2c5)](this[_0x2dba02(0x1de)],_0x235806);if(_0x235806<=0x0)return;const _0x564400=VisuMZ[_0x2dba02(0x37f)][_0x2dba02(0x4e9)][_0x2dba02(0x486)];_0x564400['SwitchBuy']&&$gameSwitches[_0x2dba02(0x5b6)](_0x564400[_0x2dba02(0x30a)],!![]),this[_0x2dba02(0x205)][_0x2dba02(0x592)](),this[_0x2dba02(0x21d)][_0x2dba02(0x592)]();},Scene_Shop[_0x4855d9(0x3d0)]['onSellItem']=function(_0x1c3e36,_0x2a0a28){const _0x29c50a=_0x4855d9;this[_0x29c50a(0x530)](_0x1c3e36,_0x2a0a28),$gameParty[_0x29c50a(0x3c2)](_0x1c3e36,_0x2a0a28),$gameParty[_0x29c50a(0x5dd)](_0x2a0a28*this[_0x29c50a(0x233)]());},Scene_Shop['prototype'][_0x4855d9(0x530)]=function(_0x5b3809,_0x23d8dd){const _0x10de3f=_0x4855d9;if(!_0x5b3809)return;if(!_0x23d8dd)return;const _0x54e897=VisuMZ['ItemsEquipsCore'][_0x10de3f(0x20e)],_0x17504a=_0x5b3809['note']||'';if(_0x17504a['match'](_0x54e897['SellTurnSwitchOn'])){const _0xbc3139=String(RegExp['$1'])[_0x10de3f(0x4fc)](',')[_0x10de3f(0x5bd)](_0x49c8ba=>Number(_0x49c8ba));for(const _0x24d2d6 of _0xbc3139){$gameSwitches[_0x10de3f(0x5b6)](_0x24d2d6,!![]);}}if(_0x17504a['match'](_0x54e897[_0x10de3f(0x3dc)])){const _0x30d0f7=String(RegExp['$1'])[_0x10de3f(0x4fc)](',')[_0x10de3f(0x5bd)](_0x5e7f1c=>Number(_0x5e7f1c));for(const _0x40c3ff of _0x30d0f7){$gameSwitches[_0x10de3f(0x5b6)](_0x40c3ff,![]);}}};function Sprite_NewLabel(){this['initialize'](...arguments);}Sprite_NewLabel[_0x4855d9(0x3d0)]=Object[_0x4855d9(0x4e1)](Sprite['prototype']),Sprite_NewLabel[_0x4855d9(0x3d0)][_0x4855d9(0x204)]=Sprite_NewLabel,Sprite_NewLabel[_0x4855d9(0x3d0)][_0x4855d9(0x53b)]=function(){const _0x34e0ce=_0x4855d9;Sprite[_0x34e0ce(0x3d0)][_0x34e0ce(0x53b)][_0x34e0ce(0x60d)](this),this[_0x34e0ce(0x1e5)]();},Sprite_NewLabel[_0x4855d9(0x3d0)][_0x4855d9(0x1e5)]=function(){const _0x4be121=_0x4855d9,_0x3aad4f=0x20,_0x349e0d=0x20;this[_0x4be121(0x3d6)]=new Bitmap(_0x3aad4f,_0x349e0d),this[_0x4be121(0x4f0)](),this[_0x4be121(0x47c)]();},Sprite_NewLabel[_0x4855d9(0x3d0)][_0x4855d9(0x4f0)]=function(){const _0x386353=_0x4855d9,_0x426d72=VisuMZ[_0x386353(0x37f)][_0x386353(0x4e9)]['New'][_0x386353(0x369)];if(_0x426d72<=0x0)return;const _0x23a54e=ImageManager[_0x386353(0x3e0)](_0x386353(0x5ac)),_0x187b45=ImageManager[_0x386353(0x207)],_0x15cfd4=ImageManager[_0x386353(0x449)],_0x4909f5=_0x426d72%0x10*_0x187b45,_0x50750c=Math[_0x386353(0x4e7)](_0x426d72/0x10)*_0x15cfd4;this[_0x386353(0x3d6)][_0x386353(0x43c)](_0x23a54e,_0x4909f5,_0x50750c,_0x187b45,_0x15cfd4,0x0,0x0);},Sprite_NewLabel[_0x4855d9(0x3d0)]['drawNewLabelText']=function(){const _0x42fe54=_0x4855d9,_0x12b7ef=VisuMZ[_0x42fe54(0x37f)][_0x42fe54(0x4e9)][_0x42fe54(0x608)],_0x64ee12=_0x12b7ef[_0x42fe54(0x50f)];if(_0x64ee12==='')return;const _0x2ec3dc=0x20,_0x21df72=0x20;this[_0x42fe54(0x3d6)][_0x42fe54(0x300)]=_0x12b7ef[_0x42fe54(0x4d9)]||$gameSystem[_0x42fe54(0x389)](),this['bitmap'][_0x42fe54(0x60f)]=this[_0x42fe54(0x33c)](),this['bitmap'][_0x42fe54(0x373)]=_0x12b7ef[_0x42fe54(0x40f)],this[_0x42fe54(0x3d6)][_0x42fe54(0x2e1)](_0x64ee12,0x0,_0x21df72/0x2,_0x2ec3dc,_0x21df72/0x2,'center');},Sprite_NewLabel[_0x4855d9(0x3d0)]['getTextColor']=function(){const _0x2f4e25=_0x4855d9,_0xeafdcd=VisuMZ[_0x2f4e25(0x37f)][_0x2f4e25(0x4e9)][_0x2f4e25(0x608)]['FontColor'];return _0xeafdcd['match'](/#(.*)/i)?'#'+String(RegExp['$1']):ColorManager[_0x2f4e25(0x60f)](_0xeafdcd);},Window_Base[_0x4855d9(0x3d0)][_0x4855d9(0x490)]=function(_0x15509e,_0x24acd3,_0x225a14,_0x27b1d0){const _0xfc4619=_0x4855d9;if(_0x15509e){const _0x21d5e4=ImageManager['standardIconWidth']||0x20,_0x2f3312=_0x21d5e4-ImageManager['iconWidth'],_0x1ffd4c=_0x21d5e4+0x4,_0xb01a57=_0x225a14+(this['lineHeight']()-ImageManager[_0xfc4619(0x449)])/0x2,_0x406ff7=Math[_0xfc4619(0x627)](0x0,_0x27b1d0-_0x1ffd4c);this[_0xfc4619(0x2ba)](ColorManager[_0xfc4619(0x3f0)](_0x15509e)),this[_0xfc4619(0x347)](_0x15509e[_0xfc4619(0x3a2)],_0x24acd3+Math[_0xfc4619(0x31d)](_0x2f3312/0x2),_0xb01a57),this[_0xfc4619(0x2e1)](_0x15509e[_0xfc4619(0x2ea)],_0x24acd3+_0x1ffd4c,_0x225a14,_0x406ff7),this[_0xfc4619(0x3ec)]();}},Window_Base[_0x4855d9(0x3d0)][_0x4855d9(0x2a6)]=function(_0x4f139a,_0x498399,_0x135feb,_0x1a9467){const _0x44f641=_0x4855d9;if(this['isDrawItemNumber'](_0x4f139a)){this[_0x44f641(0x35b)]();const _0x431da9=VisuMZ['ItemsEquipsCore'][_0x44f641(0x4e9)][_0x44f641(0x323)],_0x479900=_0x431da9[_0x44f641(0x268)],_0x2be653=_0x479900['format']($gameParty['numItems'](_0x4f139a));this[_0x44f641(0x45e)][_0x44f641(0x373)]=_0x431da9[_0x44f641(0x5de)],this[_0x44f641(0x2e1)](_0x2be653,_0x498399,_0x135feb,_0x1a9467,_0x44f641(0x4d8)),this[_0x44f641(0x35b)]();}},Window_Base['prototype'][_0x4855d9(0x586)]=function(_0x45fdc9){const _0xaf43a=_0x4855d9;if(DataManager[_0xaf43a(0x47a)](_0x45fdc9))return $dataSystem[_0xaf43a(0x2a5)];return!![];},Window_Base[_0x4855d9(0x3d0)]['drawItemDarkRect']=function(_0x590e77,_0x7aa72d,_0xfcdc38,_0x36c5e6,_0x23cae0){const _0x14d528=_0x4855d9;_0x23cae0=Math[_0x14d528(0x627)](_0x23cae0||0x1,0x1);while(_0x23cae0--){_0x36c5e6=_0x36c5e6||this['lineHeight'](),this[_0x14d528(0x581)][_0x14d528(0x294)]=0xa0;const _0x100201=ColorManager[_0x14d528(0x3b7)]();this[_0x14d528(0x581)][_0x14d528(0x5ad)](_0x590e77+0x1,_0x7aa72d+0x1,_0xfcdc38-0x2,_0x36c5e6-0x2,_0x100201),this['contentsBack'][_0x14d528(0x294)]=0xff;}},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x315)]=Window_Selectable[_0x4855d9(0x3d0)]['initialize'],Window_Selectable['prototype'][_0x4855d9(0x53b)]=function(_0x2bb31d){const _0xb50394=_0x4855d9;this[_0xb50394(0x202)](),VisuMZ[_0xb50394(0x37f)][_0xb50394(0x315)][_0xb50394(0x60d)](this,_0x2bb31d);},Window_Selectable[_0x4855d9(0x3d0)][_0x4855d9(0x202)]=function(){const _0x1c563a=_0x4855d9;this['_newLabelSprites']={},this[_0x1c563a(0x5da)]=0xff,this[_0x1c563a(0x291)]=VisuMZ['ItemsEquipsCore'][_0x1c563a(0x4e9)][_0x1c563a(0x608)][_0x1c563a(0x442)],this[_0x1c563a(0x538)]=VisuMZ[_0x1c563a(0x37f)][_0x1c563a(0x4e9)][_0x1c563a(0x608)][_0x1c563a(0x58f)];},Window_Selectable['prototype'][_0x4855d9(0x32f)]=function(){return![];},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x3eb)]=Window_Selectable[_0x4855d9(0x3d0)][_0x4855d9(0x239)],Window_Selectable[_0x4855d9(0x3d0)]['setHelpWindowItem']=function(_0x2c72f4){const _0x322d1c=_0x4855d9;VisuMZ['ItemsEquipsCore'][_0x322d1c(0x3eb)][_0x322d1c(0x60d)](this,_0x2c72f4);if(this['isShowNew']())this[_0x322d1c(0x2df)](_0x2c72f4);},Window_Selectable[_0x4855d9(0x3d0)]['clearNewLabelFromItem']=function(_0x402d1d){const _0x5d5084=_0x4855d9;if(!_0x402d1d)return;$gameParty[_0x5d5084(0x29d)](_0x402d1d);let _0x3834b0='';if(DataManager[_0x5d5084(0x281)](_0x402d1d))_0x3834b0=_0x5d5084(0x606)[_0x5d5084(0x4b0)](_0x402d1d['id']);else{if(DataManager[_0x5d5084(0x405)](_0x402d1d))_0x3834b0=_0x5d5084(0x575)[_0x5d5084(0x4b0)](_0x402d1d['id']);else{if(DataManager['isArmor'](_0x402d1d))_0x3834b0=_0x5d5084(0x513)[_0x5d5084(0x4b0)](_0x402d1d['id']);else return;}}const _0x5809d2=this[_0x5d5084(0x246)][_0x3834b0];if(_0x5809d2)_0x5809d2[_0x5d5084(0x496)]();},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x223)]=Window_Selectable[_0x4855d9(0x3d0)][_0x4855d9(0x592)],Window_Selectable['prototype'][_0x4855d9(0x592)]=function(){const _0x290a9b=_0x4855d9;this['hideNewLabelSprites'](),VisuMZ[_0x290a9b(0x37f)][_0x290a9b(0x223)][_0x290a9b(0x60d)](this);},Window_Selectable[_0x4855d9(0x3d0)][_0x4855d9(0x384)]=function(){const _0xbef45e=_0x4855d9;for(const _0x46daae of Object[_0xbef45e(0x51e)](this[_0xbef45e(0x246)])){_0x46daae[_0xbef45e(0x496)]();}},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x51c)]=Window_Selectable[_0x4855d9(0x3d0)]['update'],Window_Selectable['prototype'][_0x4855d9(0x2a8)]=function(){const _0x5860b1=_0x4855d9;this[_0x5860b1(0x287)](),VisuMZ[_0x5860b1(0x37f)][_0x5860b1(0x51c)][_0x5860b1(0x60d)](this);},Window_Selectable[_0x4855d9(0x3d0)][_0x4855d9(0x287)]=function(){const _0x1461ea=_0x4855d9;if(!this[_0x1461ea(0x32f)]())return;const _0x447837=this['_newLabelOpacityUpperLimit'];this['_newLabelOpacity']+=this[_0x1461ea(0x291)];(this[_0x1461ea(0x5da)]>=_0x447837||this[_0x1461ea(0x5da)]<=0x0)&&(this[_0x1461ea(0x291)]*=-0x1);this[_0x1461ea(0x5da)]=this[_0x1461ea(0x5da)][_0x1461ea(0x340)](0x0,_0x447837);for(const _0x389f24 of Object['values'](this[_0x1461ea(0x246)])){_0x389f24[_0x1461ea(0x200)]=this[_0x1461ea(0x5da)];}},Window_Selectable[_0x4855d9(0x3d0)]['createNewLabelSprite']=function(_0x5e3d30){const _0x1c068e=_0x4855d9,_0x3a233c=this[_0x1c068e(0x246)];if(_0x3a233c[_0x5e3d30])return _0x3a233c[_0x5e3d30];else{const _0x9d74ae=new Sprite_NewLabel();return _0x3a233c[_0x5e3d30]=_0x9d74ae,this[_0x1c068e(0x39b)](_0x9d74ae),_0x9d74ae;}},Window_Selectable[_0x4855d9(0x3d0)]['placeNewLabel']=function(_0x2db43d,_0xe07f77,_0x6abfa2){const _0x38b29e=_0x4855d9;let _0x46e97b='';if(DataManager['isItem'](_0x2db43d))_0x46e97b='item-%1'[_0x38b29e(0x4b0)](_0x2db43d['id']);else{if(DataManager['isWeapon'](_0x2db43d))_0x46e97b='weapon-%1'[_0x38b29e(0x4b0)](_0x2db43d['id']);else{if(DataManager[_0x38b29e(0x400)](_0x2db43d))_0x46e97b=_0x38b29e(0x513)[_0x38b29e(0x4b0)](_0x2db43d['id']);else return;}}const _0x44d473=this['createNewLabelSprite'](_0x46e97b);_0x44d473['move'](_0xe07f77,_0x6abfa2),_0x44d473[_0x38b29e(0x2e3)](),_0x44d473[_0x38b29e(0x200)]=this[_0x38b29e(0x5da)];},Window_ItemCategory[_0x4855d9(0x5c3)]=VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x4e9)][_0x4855d9(0x40e)][_0x4855d9(0x24c)],Window_ItemCategory['categoryItemTypes']=[_0x4855d9(0x328),_0x4855d9(0x5a5),_0x4855d9(0x359),_0x4855d9(0x552),_0x4855d9(0x4ea),'BattleUsable','FieldUsable',_0x4855d9(0x41a)],VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x2e9)]=Window_ItemCategory[_0x4855d9(0x3d0)][_0x4855d9(0x53b)],Window_ItemCategory['prototype'][_0x4855d9(0x53b)]=function(_0xf19014){const _0x57406c=_0x4855d9;VisuMZ['ItemsEquipsCore']['Window_ItemCategory_initialize'][_0x57406c(0x60d)](this,_0xf19014),this[_0x57406c(0x437)](_0xf19014);},Window_ItemCategory[_0x4855d9(0x3d0)][_0x4855d9(0x437)]=function(_0x39ebd1){const _0x18b115=_0x4855d9,_0x1cbe07=new Rectangle(0x0,0x0,_0x39ebd1[_0x18b115(0x428)],_0x39ebd1[_0x18b115(0x4be)]);this[_0x18b115(0x310)]=new Window_Base(_0x1cbe07),this[_0x18b115(0x310)][_0x18b115(0x200)]=0x0,this['addChild'](this['_categoryNameWindow']),this[_0x18b115(0x2cf)]();},Window_ItemCategory[_0x4855d9(0x3d0)][_0x4855d9(0x3bc)]=function(){const _0x313991=_0x4855d9;return Imported[_0x313991(0x20f)]&&Window_HorzCommand['prototype']['isUseModernControls'][_0x313991(0x60d)](this);},Window_ItemCategory[_0x4855d9(0x3d0)][_0x4855d9(0x26e)]=function(){},Window_ItemCategory[_0x4855d9(0x3d0)][_0x4855d9(0x511)]=function(){const _0x351af7=_0x4855d9;if(!this[_0x351af7(0x3bc)]())Window_HorzCommand[_0x351af7(0x3d0)]['playOkSound'][_0x351af7(0x60d)](this);},Window_ItemCategory['prototype'][_0x4855d9(0x231)]=function(){const _0x172cfc=_0x4855d9;return this[_0x172cfc(0x243)]?this['maxItems']():0x4;},Window_ItemCategory['prototype']['update']=function(){const _0x4aae78=_0x4855d9;Window_HorzCommand['prototype'][_0x4aae78(0x2a8)]['call'](this),this[_0x4aae78(0x2be)]&&this[_0x4aae78(0x2be)][_0x4aae78(0x374)](this[_0x4aae78(0x54a)]());},Window_ItemCategory['prototype'][_0x4855d9(0x521)]=function(){const _0x39b083=_0x4855d9;if(this[_0x39b083(0x2e2)]()){const _0x1ec526=this[_0x39b083(0x42b)]();if(this['_itemWindow']&&this[_0x39b083(0x2be)][_0x39b083(0x231)]()<=0x1)Input[_0x39b083(0x30b)](_0x39b083(0x4d8))&&this[_0x39b083(0x5fe)](Input[_0x39b083(0x242)](_0x39b083(0x4d8))),Input[_0x39b083(0x30b)](_0x39b083(0x37b))&&this[_0x39b083(0x45c)](Input['isTriggered']('left'));else this[_0x39b083(0x2be)]&&this[_0x39b083(0x2be)][_0x39b083(0x231)]()>0x1&&(Input[_0x39b083(0x30b)](_0x39b083(0x430))&&!Input[_0x39b083(0x49a)](_0x39b083(0x1ee))&&this[_0x39b083(0x5fe)](Input[_0x39b083(0x242)](_0x39b083(0x430))),Input[_0x39b083(0x30b)]('pageup')&&!Input[_0x39b083(0x49a)]('shift')&&this[_0x39b083(0x45c)](Input[_0x39b083(0x242)](_0x39b083(0x624))));this[_0x39b083(0x42b)]()!==_0x1ec526&&this[_0x39b083(0x368)]();}},Window_ItemCategory[_0x4855d9(0x3d0)]['processHandling']=function(){const _0x1a3545=_0x4855d9;if(this[_0x1a3545(0x3bc)]())return;Window_HorzCommand[_0x1a3545(0x3d0)][_0x1a3545(0x1f9)][_0x1a3545(0x60d)](this);},Window_ItemCategory['prototype'][_0x4855d9(0x418)]=function(){const _0x3f1781=_0x4855d9;return this[_0x3f1781(0x3bc)]()?![]:Window_HorzCommand[_0x3f1781(0x3d0)][_0x3f1781(0x418)][_0x3f1781(0x60d)](this);},Window_ItemCategory[_0x4855d9(0x3d0)][_0x4855d9(0x55c)]=function(){const _0x120551=_0x4855d9;if(this['isOpenAndActive']()){TouchInput[_0x120551(0x242)]()&&this[_0x120551(0x549)](!![]);if(TouchInput[_0x120551(0x602)]())this['onTouchOk']();else TouchInput[_0x120551(0x4ff)]()&&this['onTouchCancel']();}},Window_ItemCategory[_0x4855d9(0x3d0)][_0x4855d9(0x549)]=function(_0x16167e){const _0x42263c=_0x4855d9;this[_0x42263c(0x3bc)]()?this['onTouchSelectModern'](!![]):Window_HorzCommand['prototype'][_0x42263c(0x549)]['call'](this,_0x16167e);},Window_ItemCategory[_0x4855d9(0x3d0)][_0x4855d9(0x20a)]=function(_0x28c2cb){const _0x130037=_0x4855d9;this[_0x130037(0x316)]=![];if(this[_0x130037(0x2e2)]()){const _0x115f8a=this[_0x130037(0x42b)](),_0x8b700=this[_0x130037(0x2fd)]();_0x8b700>=0x0&&_0x8b700!==this['index']()&&this[_0x130037(0x5fd)](_0x8b700),_0x28c2cb&&this[_0x130037(0x42b)]()!==_0x115f8a&&this[_0x130037(0x368)]();}},Window_ItemCategory[_0x4855d9(0x3d0)][_0x4855d9(0x338)]=function(){const _0x1756b7=_0x4855d9;this['addItemCategories'](),this[_0x1756b7(0x5fd)](this[_0x1756b7(0x42b)]());},Window_ItemCategory[_0x4855d9(0x3d0)][_0x4855d9(0x621)]=function(){const _0x19851f=_0x4855d9;for(const _0x341e8d of Window_ItemCategory['categoryList']){this[_0x19851f(0x24e)](_0x341e8d);}},Window_ItemCategory['prototype']['addItemCategory']=function(_0x492c03){const _0x318e5b=_0x4855d9,_0x5c7a70=_0x492c03['Type'],_0x5c849d=_0x492c03[_0x318e5b(0x369)],_0x100219=_0x492c03[_0x318e5b(0x1e0)]||0x0;if(_0x100219>0x0&&!$gameSwitches['value'](_0x100219))return;let _0x4c14f4='',_0x19fd8d=_0x318e5b(0x57d),_0x41060a=_0x5c7a70;if(_0x5c7a70[_0x318e5b(0x325)](/Category:(.*)/i))_0x4c14f4=String(RegExp['$1'])[_0x318e5b(0x626)]();else{if(Window_ItemCategory['categoryItemTypes'][_0x318e5b(0x5a2)](_0x5c7a70))_0x4c14f4=VisuMZ[_0x318e5b(0x37f)][_0x318e5b(0x4e9)]['Categories'][_0x5c7a70];else{if([_0x318e5b(0x38a),'RegularItems'][_0x318e5b(0x5a2)](_0x5c7a70))_0x4c14f4=TextManager[_0x318e5b(0x42c)];else{if(_0x5c7a70==='KeyItems')_0x4c14f4=TextManager[_0x318e5b(0x3b0)];else{if(_0x5c7a70===_0x318e5b(0x286))_0x4c14f4=TextManager[_0x318e5b(0x30e)];else{if(_0x5c7a70===_0x318e5b(0x4c9))_0x4c14f4=TextManager[_0x318e5b(0x4ee)];else{if(_0x5c7a70[_0x318e5b(0x325)](/WTYPE:(\d+)/i))_0x4c14f4=$dataSystem[_0x318e5b(0x50c)][Number(RegExp['$1'])]||'';else{if(_0x5c7a70[_0x318e5b(0x325)](/ATYPE:(\d+)/i))_0x4c14f4=$dataSystem[_0x318e5b(0x308)][Number(RegExp['$1'])]||'';else _0x5c7a70[_0x318e5b(0x325)](/ETYPE:(\d+)/i)&&(_0x4c14f4=$dataSystem[_0x318e5b(0x346)][Number(RegExp['$1'])]||'');}}}}}}}if(TextManager['parseLocalizedText']&&TextManager[_0x318e5b(0x1e8)]()){const _0x269e46=_0x4c14f4[_0x318e5b(0x293)]()[_0x318e5b(0x626)]();if($dataLocalization[_0x269e46]&&_0x269e46[_0x318e5b(0x523)]>0x0){const _0x288b44=ConfigManager[_0x318e5b(0x4af)]||_0x318e5b(0x59c);_0x4c14f4=$dataLocalization[_0x269e46][_0x288b44]||_0x318e5b(0x455);}}_0x5c849d>0x0&&this[_0x318e5b(0x487)]()!==_0x318e5b(0x61e)&&(_0x4c14f4=_0x318e5b(0x419)[_0x318e5b(0x4b0)](_0x5c849d,_0x4c14f4)),this[_0x318e5b(0x2f2)](_0x4c14f4,_0x19fd8d,!![],_0x41060a);},Window_ItemCategory[_0x4855d9(0x3d0)][_0x4855d9(0x50b)]=function(){const _0x5aec64=_0x4855d9;return VisuMZ[_0x5aec64(0x37f)]['Settings'][_0x5aec64(0x40e)][_0x5aec64(0x2c1)];},Window_ItemCategory[_0x4855d9(0x3d0)]['drawItem']=function(_0x270b1c){const _0x4d1ff1=_0x4855d9,_0x3041cd=this['categoryStyleCheck'](_0x270b1c);if(_0x3041cd===_0x4d1ff1(0x4a5))this[_0x4d1ff1(0x350)](_0x270b1c);else _0x3041cd==='icon'?this['drawItemStyleIcon'](_0x270b1c):Window_HorzCommand[_0x4d1ff1(0x3d0)][_0x4d1ff1(0x4a2)][_0x4d1ff1(0x60d)](this,_0x270b1c);},Window_ItemCategory[_0x4855d9(0x3d0)][_0x4855d9(0x487)]=function(){const _0x301697=_0x4855d9;return VisuMZ['ItemsEquipsCore']['Settings']['Categories'][_0x301697(0x4cf)];},Window_ItemCategory[_0x4855d9(0x3d0)]['categoryStyleCheck']=function(_0x51c08f){const _0x39c4f1=_0x4855d9;if(_0x51c08f<0x0)return _0x39c4f1(0x61e);const _0x40631d=this[_0x39c4f1(0x487)]();if(_0x40631d!=='auto')return _0x40631d;else{const _0x42020a=this[_0x39c4f1(0x2c6)](_0x51c08f);if(_0x42020a[_0x39c4f1(0x325)](/\\I\[(\d+)\]/i)){const _0x21e95c=this[_0x39c4f1(0x54e)](_0x51c08f),_0x3dce31=this['textSizeEx'](_0x42020a)[_0x39c4f1(0x428)];return _0x3dce31<=_0x21e95c[_0x39c4f1(0x428)]?_0x39c4f1(0x4a5):_0x39c4f1(0x2cd);}else return _0x39c4f1(0x61e);}},Window_ItemCategory[_0x4855d9(0x3d0)][_0x4855d9(0x350)]=function(_0x4b0589){const _0x5695e6=_0x4855d9,_0x3bb07e=this[_0x5695e6(0x54e)](_0x4b0589),_0x4c00fe=this[_0x5695e6(0x2c6)](_0x4b0589),_0x2205cc=this[_0x5695e6(0x3ca)](_0x4c00fe)[_0x5695e6(0x428)];this[_0x5695e6(0x372)](this['isCommandEnabled'](_0x4b0589));const _0x5e5b3e=this[_0x5695e6(0x50b)]();if(_0x5e5b3e===_0x5695e6(0x4d8))this[_0x5695e6(0x275)](_0x4c00fe,_0x3bb07e['x']+_0x3bb07e[_0x5695e6(0x428)]-_0x2205cc,_0x3bb07e['y'],_0x2205cc);else{if(_0x5e5b3e===_0x5695e6(0x589)){const _0x44b014=_0x3bb07e['x']+Math['floor']((_0x3bb07e['width']-_0x2205cc)/0x2);this['drawTextEx'](_0x4c00fe,_0x44b014,_0x3bb07e['y'],_0x2205cc);}else this[_0x5695e6(0x275)](_0x4c00fe,_0x3bb07e['x'],_0x3bb07e['y'],_0x2205cc);}},Window_ItemCategory[_0x4855d9(0x3d0)][_0x4855d9(0x365)]=function(_0x53d053){const _0x373ed4=_0x4855d9,_0x3ea86b=this[_0x373ed4(0x2c6)](_0x53d053);if(_0x3ea86b[_0x373ed4(0x325)](/\\I\[(\d+)\]/i)){const _0x102e85=Number(RegExp['$1'])||0x0,_0xfa180a=this['itemLineRect'](_0x53d053),_0x22df3f=_0xfa180a['x']+Math[_0x373ed4(0x4e7)]((_0xfa180a['width']-ImageManager[_0x373ed4(0x207)])/0x2),_0x21cfad=_0xfa180a['y']+(_0xfa180a[_0x373ed4(0x4be)]-ImageManager[_0x373ed4(0x449)])/0x2;this[_0x373ed4(0x347)](_0x102e85,_0x22df3f,_0x21cfad);}},VisuMZ['ItemsEquipsCore'][_0x4855d9(0x577)]=Window_ItemCategory['prototype'][_0x4855d9(0x4fa)],Window_ItemCategory[_0x4855d9(0x3d0)][_0x4855d9(0x4fa)]=function(_0x1e962d){const _0x5bdde9=_0x4855d9;VisuMZ['ItemsEquipsCore'][_0x5bdde9(0x577)]['call'](this,_0x1e962d),_0x1e962d[_0x5bdde9(0x5fc)]=this;},Window_ItemCategory['prototype'][_0x4855d9(0x1e4)]=function(){const _0x5f2ddf=_0x4855d9;Window_HorzCommand[_0x5f2ddf(0x3d0)][_0x5f2ddf(0x1e4)]['call'](this);if(this['_categoryNameWindow'])this['updateCategoryNameWindow']();},Window_ItemCategory[_0x4855d9(0x3d0)][_0x4855d9(0x2cf)]=function(){const _0x40d0df=_0x4855d9,_0x2266e9=this[_0x40d0df(0x310)];_0x2266e9[_0x40d0df(0x45e)]['clear']();const _0x1f92df=this[_0x40d0df(0x4f3)](this[_0x40d0df(0x42b)]());if(_0x1f92df===_0x40d0df(0x2cd)){const _0x2aef01=this[_0x40d0df(0x54e)](this[_0x40d0df(0x42b)]());let _0x46e134=this[_0x40d0df(0x2c6)](this[_0x40d0df(0x42b)]());_0x46e134=_0x46e134['replace'](/\\I\[(\d+)\]/gi,''),_0x2266e9[_0x40d0df(0x35b)](),this[_0x40d0df(0x37e)](_0x46e134,_0x2aef01),this[_0x40d0df(0x227)](_0x46e134,_0x2aef01),this['categoryNameWindowCenter'](_0x46e134,_0x2aef01);}},Window_ItemCategory[_0x4855d9(0x3d0)][_0x4855d9(0x37e)]=function(_0x2d65a9,_0x469cae){},Window_ItemCategory[_0x4855d9(0x3d0)][_0x4855d9(0x227)]=function(_0x1ae1cd,_0x53e55e){const _0x23f415=_0x4855d9,_0x27804d=this[_0x23f415(0x310)];_0x27804d[_0x23f415(0x2e1)](_0x1ae1cd,0x0,_0x53e55e['y'],_0x27804d[_0x23f415(0x47e)],_0x23f415(0x589));},Window_ItemCategory[_0x4855d9(0x3d0)][_0x4855d9(0x541)]=function(_0x473360,_0x2c2172){const _0x3e61cd=_0x4855d9,_0x3207b8=this['_categoryNameWindow'],_0x5abbd0=$gameSystem[_0x3e61cd(0x35a)](),_0x43e862=_0x2c2172['x']+Math[_0x3e61cd(0x4e7)](_0x2c2172[_0x3e61cd(0x428)]/0x2)+_0x5abbd0;_0x3207b8['x']=_0x3207b8[_0x3e61cd(0x428)]/-0x2+_0x43e862,_0x3207b8['y']=Math[_0x3e61cd(0x4e7)](_0x2c2172[_0x3e61cd(0x4be)]/0x2);},Window_ItemList['prototype'][_0x4855d9(0x521)]=function(){const _0xaad0db=_0x4855d9;if(this[_0xaad0db(0x2e2)]()){const _0x353b60=this['index']();if(this[_0xaad0db(0x231)]()<=0x1)!this[_0xaad0db(0x533)](_0xaad0db(0x430))&&Input[_0xaad0db(0x242)](_0xaad0db(0x430))&&this[_0xaad0db(0x3bf)](),!this['isHandled'](_0xaad0db(0x624))&&Input[_0xaad0db(0x242)](_0xaad0db(0x624))&&this[_0xaad0db(0x5c4)]();else this[_0xaad0db(0x231)]()>0x1&&(Input[_0xaad0db(0x30b)](_0xaad0db(0x4d8))&&this['cursorRight'](Input[_0xaad0db(0x242)](_0xaad0db(0x4d8))),Input[_0xaad0db(0x30b)]('left')&&this[_0xaad0db(0x45c)](Input[_0xaad0db(0x242)](_0xaad0db(0x37b))),this[_0xaad0db(0x617)]()?(Input[_0xaad0db(0x242)]('pagedown')&&Input[_0xaad0db(0x49a)](_0xaad0db(0x1ee))&&this[_0xaad0db(0x3bf)](),Input[_0xaad0db(0x242)](_0xaad0db(0x624))&&Input[_0xaad0db(0x49a)](_0xaad0db(0x1ee))&&this[_0xaad0db(0x5c4)]()):(Input[_0xaad0db(0x242)](_0xaad0db(0x430))&&this[_0xaad0db(0x3bf)](),Input[_0xaad0db(0x242)](_0xaad0db(0x624))&&this[_0xaad0db(0x5c4)]()));Input[_0xaad0db(0x30b)](_0xaad0db(0x506))&&(Input[_0xaad0db(0x49a)]('shift')&&this['allowShiftScrolling']()?this[_0xaad0db(0x3bf)]():this['cursorDown'](Input[_0xaad0db(0x242)](_0xaad0db(0x506)))),Input['isRepeated']('up')&&(Input['isPressed'](_0xaad0db(0x1ee))&&this[_0xaad0db(0x5c0)]()?this['cursorPageup']():this[_0xaad0db(0x445)](Input[_0xaad0db(0x242)]('up'))),Imported[_0xaad0db(0x20f)]&&this['processCursorHomeEndTrigger'](),this['index']()!==_0x353b60&&this[_0xaad0db(0x368)]();}},Window_ItemList[_0x4855d9(0x3d0)][_0x4855d9(0x617)]=function(){const _0x3cad11=_0x4855d9,_0x2ec967=SceneManager[_0x3cad11(0x3a8)],_0x3cd437=[Scene_Item,Scene_Shop];return _0x3cd437[_0x3cad11(0x5a2)](_0x2ec967[_0x3cad11(0x204)]);},Window_ItemList[_0x4855d9(0x3d0)]['activate']=function(){const _0x400677=_0x4855d9;Window_Selectable[_0x400677(0x3d0)][_0x400677(0x248)][_0x400677(0x60d)](this),this[_0x400677(0x5fc)]&&this[_0x400677(0x5fc)][_0x400677(0x3bc)]()&&this[_0x400677(0x5fc)]['activate']();},Window_ItemList[_0x4855d9(0x3d0)][_0x4855d9(0x411)]=function(){const _0x36ce0d=_0x4855d9;Window_Selectable[_0x36ce0d(0x3d0)]['deactivate'][_0x36ce0d(0x60d)](this),this['_categoryWindow']&&this[_0x36ce0d(0x5fc)][_0x36ce0d(0x3bc)]()&&this[_0x36ce0d(0x5fc)][_0x36ce0d(0x411)]();},Window_ItemList['prototype']['setCategory']=function(_0x51fa5e){const _0x57da32=_0x4855d9;this[_0x57da32(0x58b)]!==_0x51fa5e&&(this['_category']=_0x51fa5e,this[_0x57da32(0x592)](),this[_0x57da32(0x5fc)]&&this[_0x57da32(0x5fc)]['isUseModernControls']()?this[_0x57da32(0x349)](0x0):this[_0x57da32(0x3cc)](0x0,0x0));},VisuMZ['ItemsEquipsCore'][_0x4855d9(0x4e8)]=Window_ItemList[_0x4855d9(0x3d0)][_0x4855d9(0x231)],Window_ItemList[_0x4855d9(0x3d0)]['maxCols']=function(){const _0x404388=_0x4855d9;if(SceneManager[_0x404388(0x3a8)][_0x404388(0x204)]===Scene_Battle)return VisuMZ[_0x404388(0x37f)][_0x404388(0x4e8)][_0x404388(0x60d)](this);else return SceneManager[_0x404388(0x3a8)]['constructor']===Scene_Map?VisuMZ[_0x404388(0x37f)][_0x404388(0x4e8)]['call'](this):VisuMZ[_0x404388(0x37f)]['Settings']['ItemScene']['ListWindowCols'];},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x43e)]=Window_ItemList[_0x4855d9(0x3d0)][_0x4855d9(0x500)],Window_ItemList[_0x4855d9(0x3d0)][_0x4855d9(0x500)]=function(){const _0x46462b=_0x4855d9;return this['maxCols']()<=0x1?Window_Selectable[_0x46462b(0x3d0)][_0x46462b(0x500)][_0x46462b(0x60d)](this):VisuMZ[_0x46462b(0x37f)][_0x46462b(0x43e)][_0x46462b(0x60d)](this);},Window_ItemList['prototype'][_0x4855d9(0x5a2)]=function(_0x3a21a0){const _0x577886=_0x4855d9;switch(this[_0x577886(0x58b)]){case'AllItems':return DataManager['isItem'](_0x3a21a0);case _0x577886(0x255):return DataManager[_0x577886(0x281)](_0x3a21a0)&&_0x3a21a0['itypeId']===0x1;case _0x577886(0x2f8):return DataManager[_0x577886(0x281)](_0x3a21a0)&&_0x3a21a0[_0x577886(0x440)]===0x2;case _0x577886(0x328):return DataManager[_0x577886(0x281)](_0x3a21a0)&&_0x3a21a0['itypeId']===0x3;case'HiddenItemB':return DataManager['isItem'](_0x3a21a0)&&_0x3a21a0[_0x577886(0x440)]===0x4;case _0x577886(0x552):return DataManager[_0x577886(0x281)](_0x3a21a0)&&_0x3a21a0[_0x577886(0x2d5)];case _0x577886(0x359):return DataManager[_0x577886(0x281)](_0x3a21a0)&&!_0x3a21a0[_0x577886(0x2d5)];case _0x577886(0x4ea):return DataManager[_0x577886(0x281)](_0x3a21a0)&&[0x0][_0x577886(0x5a2)](_0x3a21a0['occasion']);case _0x577886(0x273):return DataManager['isItem'](_0x3a21a0)&&[0x0,0x1][_0x577886(0x5a2)](_0x3a21a0['occasion']);case'FieldUsable':return DataManager[_0x577886(0x281)](_0x3a21a0)&&[0x0,0x2][_0x577886(0x5a2)](_0x3a21a0[_0x577886(0x46c)]);case _0x577886(0x41a):return DataManager['isItem'](_0x3a21a0)&&[0x3][_0x577886(0x5a2)](_0x3a21a0[_0x577886(0x46c)]);case'AllWeapons':return DataManager['isWeapon'](_0x3a21a0);case _0x577886(0x4c9):return DataManager[_0x577886(0x400)](_0x3a21a0);default:if(this[_0x577886(0x58b)][_0x577886(0x325)](/WTYPE:(\d+)/i))return DataManager[_0x577886(0x405)](_0x3a21a0)&&_0x3a21a0[_0x577886(0x2c9)]===Number(RegExp['$1']);else{if(this[_0x577886(0x58b)][_0x577886(0x325)](/WTYPE:(.*)/i)){const _0x363bcb=$dataSystem['weaponTypes']['indexOf'](String(RegExp['$1'])[_0x577886(0x626)]());return DataManager[_0x577886(0x405)](_0x3a21a0)&&_0x3a21a0[_0x577886(0x2c9)]===_0x363bcb;}else{if(this[_0x577886(0x58b)][_0x577886(0x325)](/ATYPE:(\d+)/i))return DataManager[_0x577886(0x400)](_0x3a21a0)&&_0x3a21a0[_0x577886(0x23a)]===Number(RegExp['$1']);else{if(this[_0x577886(0x58b)][_0x577886(0x325)](/ATYPE:(.*)/i)){const _0x3d7a28=$dataSystem[_0x577886(0x308)]['indexOf'](String(RegExp['$1'])[_0x577886(0x626)]());return DataManager['isArmor'](_0x3a21a0)&&_0x3a21a0[_0x577886(0x23a)]===_0x3d7a28;}else{if(this[_0x577886(0x58b)]['match'](/ETYPE:(\d+)/i))return!!_0x3a21a0&&_0x3a21a0['etypeId']===Number(RegExp['$1']);else{if(this[_0x577886(0x58b)][_0x577886(0x325)](/ETYPE:(.*)/i)){const _0x3adb26=$dataSystem[_0x577886(0x346)][_0x577886(0x3d8)](String(RegExp['$1'])[_0x577886(0x626)]());return DataManager[_0x577886(0x400)](_0x3a21a0)&&_0x3a21a0[_0x577886(0x30c)]===_0x3adb26;}else{if(this[_0x577886(0x58b)][_0x577886(0x325)](/Category:(.*)/i))return!!_0x3a21a0&&_0x3a21a0[_0x577886(0x553)][_0x577886(0x5a2)](String(RegExp['$1'])[_0x577886(0x259)]()[_0x577886(0x626)]());}}}}}}}return![];},VisuMZ[_0x4855d9(0x37f)]['Window_ItemList_makeItemList']=Window_ItemList[_0x4855d9(0x3d0)][_0x4855d9(0x590)],Window_ItemList[_0x4855d9(0x3d0)][_0x4855d9(0x590)]=function(){const _0x32f465=_0x4855d9;VisuMZ[_0x32f465(0x37f)][_0x32f465(0x4c5)][_0x32f465(0x60d)](this);if(this[_0x32f465(0x253)]())this[_0x32f465(0x444)]();},Window_ItemList[_0x4855d9(0x3d0)][_0x4855d9(0x253)]=function(){const _0x3a1b00=_0x4855d9,_0x1c3657=[_0x3a1b00(0x34d),_0x3a1b00(0x303),_0x3a1b00(0x2b9),_0x3a1b00(0x4c0)],_0xca82ad=SceneManager[_0x3a1b00(0x3a8)];return _0x1c3657[_0x3a1b00(0x5a2)](_0xca82ad[_0x3a1b00(0x204)][_0x3a1b00(0x2ea)]);},Window_ItemList[_0x4855d9(0x3d0)]['sortListItemScene']=function(){const _0x547c68=_0x4855d9,_0xaf6864=Window_ItemCategory['categoryList'],_0x558841=_0xaf6864[_0x547c68(0x546)](_0x3b5b96=>_0x3b5b96[_0x547c68(0x363)]===this[_0x547c68(0x58b)]);if(!_0x558841){VisuMZ['ItemsEquipsCore']['SortByIDandPriority'](this[_0x547c68(0x554)]);return;}const _0x1f7890=((_0x558841[_0x547c68(0x59f)]??'ID')||'ID')['toUpperCase']()[_0x547c68(0x626)]();_0x1f7890===_0x547c68(0x5c9)?this['_data'][_0x547c68(0x58e)]((_0x22ae22,_0x4b71a0)=>{const _0x3bd4ae=_0x547c68;if(!!_0x22ae22&&!!_0x4b71a0)return _0x22ae22['name']['localeCompare'](_0x4b71a0[_0x3bd4ae(0x2ea)]);return 0x0;}):VisuMZ[_0x547c68(0x37f)]['SortByIDandPriority'](this['_data']);},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x250)]=function(_0x5bb18f){return _0x5bb18f['sort']((_0xf3b329,_0x346b49)=>{const _0x436cd6=_0x4493;if(!!_0xf3b329&&!!_0x346b49){if(_0xf3b329[_0x436cd6(0x5ed)]===undefined)VisuMZ[_0x436cd6(0x37f)]['Parse_Notetags_Sorting'](_0xf3b329);if(_0x346b49[_0x436cd6(0x5ed)]===undefined)VisuMZ[_0x436cd6(0x37f)][_0x436cd6(0x1e6)](_0x346b49);const _0x267118=_0xf3b329['sortPriority'],_0x5daf17=_0x346b49['sortPriority'];if(_0x267118!==_0x5daf17)return _0x5daf17-_0x267118;return _0xf3b329['id']-_0x346b49['id'];}return 0x0;}),_0x5bb18f;},Window_ItemList[_0x4855d9(0x3d0)][_0x4855d9(0x32f)]=function(){return!![];},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x296)]=Window_ItemList['prototype'][_0x4855d9(0x4a2)],Window_ItemList[_0x4855d9(0x3d0)][_0x4855d9(0x4a2)]=function(_0x4d8bc8){const _0x4d4bce=_0x4855d9;VisuMZ[_0x4d4bce(0x37f)][_0x4d4bce(0x296)][_0x4d4bce(0x60d)](this,_0x4d8bc8),this[_0x4d4bce(0x412)](_0x4d8bc8);},Window_ItemList[_0x4855d9(0x3d0)]['drawItemNumber']=function(_0x406237,_0x420597,_0x495d96,_0x1730cc){const _0x4849c3=_0x4855d9;Window_Selectable[_0x4849c3(0x3d0)][_0x4849c3(0x2a6)][_0x4849c3(0x60d)](this,_0x406237,_0x420597,_0x495d96,_0x1730cc);},Window_ItemList['prototype'][_0x4855d9(0x412)]=function(_0x244f0b){const _0x3bd6af=_0x4855d9,_0x275959=this[_0x3bd6af(0x574)](_0x244f0b);if(!_0x275959||!this[_0x3bd6af(0x32f)]())return;if(!$gameParty['isNewItem'](_0x275959))return;const _0x2c47f7=this[_0x3bd6af(0x54e)](_0x244f0b),_0x8aa8a9=_0x2c47f7['x'],_0x37e5ef=_0x2c47f7['y']+(this[_0x3bd6af(0x4dc)]()-0x20)/0x2,_0x3fd50a=VisuMZ[_0x3bd6af(0x37f)][_0x3bd6af(0x4e9)]['New'][_0x3bd6af(0x54c)],_0x168fef=VisuMZ['ItemsEquipsCore'][_0x3bd6af(0x4e9)][_0x3bd6af(0x608)][_0x3bd6af(0x4d7)];this[_0x3bd6af(0x41f)](_0x275959,_0x8aa8a9+_0x3fd50a,_0x37e5ef+_0x168fef);},Window_ItemList[_0x4855d9(0x3d0)][_0x4855d9(0x458)]=function(_0x524cbd){const _0x142002=_0x4855d9;this[_0x142002(0x416)]=_0x524cbd,this[_0x142002(0x1e4)]();},VisuMZ['ItemsEquipsCore'][_0x4855d9(0x406)]=Window_ItemList[_0x4855d9(0x3d0)]['updateHelp'],Window_ItemList[_0x4855d9(0x3d0)]['updateHelp']=function(){const _0x599a90=_0x4855d9;VisuMZ['ItemsEquipsCore'][_0x599a90(0x406)][_0x599a90(0x60d)](this),this[_0x599a90(0x416)]&&this[_0x599a90(0x416)][_0x599a90(0x204)]===Window_ShopStatus&&this[_0x599a90(0x416)]['setItem'](this[_0x599a90(0x42c)]());},Window_BattleItem[_0x4855d9(0x3d0)][_0x4855d9(0x263)]=function(_0x594cee){const _0x31b446=_0x4855d9;return BattleManager[_0x31b446(0x5ee)]()?BattleManager[_0x31b446(0x5ee)]()['canUse'](_0x594cee):Window_ItemList[_0x31b446(0x3d0)][_0x31b446(0x263)][_0x31b446(0x60d)](this,_0x594cee);},Window_EventItem['prototype'][_0x4855d9(0x32f)]=function(){return![];},Window_EquipStatus[_0x4855d9(0x3d0)][_0x4855d9(0x3dd)]=function(){const _0x55cca6=_0x4855d9;return VisuMZ['ItemsEquipsCore'][_0x55cca6(0x4e9)][_0x55cca6(0x625)]['EnableLayout'];},VisuMZ['ItemsEquipsCore']['Window_EquipStatus_refresh']=Window_EquipStatus[_0x4855d9(0x3d0)]['refresh'],Window_EquipStatus[_0x4855d9(0x3d0)][_0x4855d9(0x592)]=function(){const _0x5214cf=_0x4855d9;this[_0x5214cf(0x514)](),this[_0x5214cf(0x35b)]();if(this[_0x5214cf(0x2f0)])this[_0x5214cf(0x2f0)][_0x5214cf(0x592)]();this['isUseItemsEquipsCoreUpdatedLayout']()?this[_0x5214cf(0x548)]():VisuMZ[_0x5214cf(0x37f)]['Window_EquipStatus_refresh'][_0x5214cf(0x60d)](this);},Window_EquipStatus['prototype'][_0x4855d9(0x548)]=function(){const _0x36d85f=_0x4855d9;this[_0x36d85f(0x45e)][_0x36d85f(0x5bf)]();if(!this['_actor'])return;if(this[_0x36d85f(0x317)]()){const _0x4c66ba=ImageManager[_0x36d85f(0x2c0)](this[_0x36d85f(0x2f0)][_0x36d85f(0x232)]());_0x4c66ba[_0x36d85f(0x5e9)](this['onMenuImageLoad'][_0x36d85f(0x5cf)](this));}else this[_0x36d85f(0x4f5)]();},Window_EquipStatus[_0x4855d9(0x3d0)][_0x4855d9(0x317)]=function(){const _0x2b2f0d=_0x4855d9;return Imported['VisuMZ_1_MainMenuCore']&&this[_0x2b2f0d(0x2f0)]['getMenuImage']()!==''&&VisuMZ[_0x2b2f0d(0x37f)]['Settings']['EquipScene']['MenuPortraits'];},Window_EquipStatus['prototype']['onMenuImageLoad']=function(){const _0x531f5f=_0x4855d9;VisuMZ['ItemsEquipsCore']['Settings'][_0x531f5f(0x625)][_0x531f5f(0x4ab)][_0x531f5f(0x60d)](this),this[_0x531f5f(0x2ef)]();},Window_EquipStatus['prototype'][_0x4855d9(0x4f5)]=function(){const _0x5ba9df=_0x4855d9;VisuMZ[_0x5ba9df(0x37f)][_0x5ba9df(0x4e9)][_0x5ba9df(0x625)][_0x5ba9df(0x2a7)][_0x5ba9df(0x60d)](this),this[_0x5ba9df(0x2ef)]();},Window_EquipStatus[_0x4855d9(0x3d0)]['drawParamsItemsEquipsCore']=function(){const _0x1e5fcb=_0x4855d9;this[_0x1e5fcb(0x35b)](),VisuMZ[_0x1e5fcb(0x37f)][_0x1e5fcb(0x4e9)][_0x1e5fcb(0x625)]['DrawParamJS']['call'](this);},Window_EquipStatus[_0x4855d9(0x3d0)]['drawItemActorMenuImage']=function(_0x359802,_0x356efb,_0x5172d7,_0x18c59d,_0x3b1262){const _0x281322=_0x4855d9,_0x4239d3=ImageManager[_0x281322(0x2c0)](_0x359802[_0x281322(0x232)]()),_0x3125ff=this['innerWidth']-_0x4239d3['width'];_0x356efb+=_0x3125ff/0x2;if(_0x3125ff<0x0)_0x18c59d-=_0x3125ff;Window_StatusBase[_0x281322(0x3d0)][_0x281322(0x2b5)]['call'](this,_0x359802,_0x356efb,_0x5172d7,_0x18c59d,_0x3b1262);},Window_EquipStatus[_0x4855d9(0x3d0)][_0x4855d9(0x484)]=function(){const _0x3da2d5=_0x4855d9;return Imported['VisuMZ_0_CoreEngine']?VisuMZ['CoreEngine'][_0x3da2d5(0x4e9)][_0x3da2d5(0x3b8)]['ExtDisplayedParams']:[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7];},Window_EquipStatus['prototype'][_0x4855d9(0x561)]=function(){const _0x297827=_0x4855d9;return VisuMZ['ItemsEquipsCore'][_0x297827(0x4e9)][_0x297827(0x625)]['ParamValueFontSize'];},Window_EquipStatus['prototype']['isUseParamNamesWithIcons']=function(){const _0x2c3329=_0x4855d9;return Imported[_0x2c3329(0x20f)]&&VisuMZ['CoreEngine'][_0x2c3329(0x4e9)][_0x2c3329(0x3b8)][_0x2c3329(0x2f7)];},Window_EquipStatus[_0x4855d9(0x3d0)]['drawUpdatedParamName']=function(_0x3cc3cc,_0x9534da,_0x217dcb,_0x55c3d9){const _0x469f1c=_0x4855d9,_0x2830c2=this[_0x469f1c(0x3e1)]();Imported[_0x469f1c(0x20f)]?this['drawParamText'](_0x9534da+_0x2830c2,_0x217dcb,_0x55c3d9,_0x3cc3cc,![]):(this[_0x469f1c(0x2ba)](ColorManager['systemColor']()),this[_0x469f1c(0x2e1)](TextManager[_0x469f1c(0x370)](_0x3cc3cc),_0x9534da+_0x2830c2,_0x217dcb,_0x55c3d9));},Window_EquipStatus['prototype'][_0x4855d9(0x576)]=function(_0x1d252f,_0x499e7b,_0x4b81dc,_0x1fc697){const _0x32705c=_0x4855d9,_0x1ba4a1=this[_0x32705c(0x3e1)]();let _0x282018=0x0;Imported[_0x32705c(0x20f)]?_0x282018=this[_0x32705c(0x2f0)][_0x32705c(0x36e)](_0x1d252f,!![]):_0x282018=this['_actor'][_0x32705c(0x370)](_0x1d252f);const _0x16a2ca=_0x282018;this['drawText'](_0x282018,_0x499e7b,_0x4b81dc,_0x1fc697-_0x1ba4a1,_0x32705c(0x4d8));},Window_EquipStatus['prototype'][_0x4855d9(0x20d)]=function(_0x32b0f0,_0x3bd549,_0x2c19c3,_0x1149bf){const _0x3c8eb0=_0x4855d9,_0x4df521=this[_0x3c8eb0(0x3e1)]();let _0x49ad15=0x0,_0x563b32=0x0,_0x587b75='';if(this[_0x3c8eb0(0x598)]){Imported[_0x3c8eb0(0x20f)]?(_0x49ad15=this[_0x3c8eb0(0x2f0)][_0x3c8eb0(0x36e)](_0x32b0f0,![]),_0x563b32=this[_0x3c8eb0(0x598)]['paramValueByName'](_0x32b0f0,![]),_0x587b75=this[_0x3c8eb0(0x598)][_0x3c8eb0(0x36e)](_0x32b0f0,!![])):(_0x49ad15=this[_0x3c8eb0(0x2f0)]['param'](_0x32b0f0),_0x563b32=this['_tempActor'][_0x3c8eb0(0x370)](_0x32b0f0),_0x587b75=this['_tempActor'][_0x3c8eb0(0x370)](_0x32b0f0));const _0x3bc5d6=_0x49ad15,_0x18e2e6=_0x563b32;diffValue=_0x18e2e6-_0x3bc5d6,this[_0x3c8eb0(0x2ba)](ColorManager[_0x3c8eb0(0x532)](diffValue)),this[_0x3c8eb0(0x2e1)](_0x587b75,_0x3bd549,_0x2c19c3,_0x1149bf-_0x4df521,_0x3c8eb0(0x4d8));}},Window_EquipStatus[_0x4855d9(0x3d0)][_0x4855d9(0x5cd)]=function(_0x215939,_0x1e5daa,_0x55b22f,_0x515a46){const _0x4a8992=_0x4855d9,_0x4e209f=this[_0x4a8992(0x3e1)]();let _0x2f124f=0x0,_0x3aa704=0x0,_0x4daa65=![];if(this[_0x4a8992(0x598)]){Imported[_0x4a8992(0x20f)]?(_0x2f124f=this[_0x4a8992(0x2f0)][_0x4a8992(0x36e)](_0x215939,![]),_0x3aa704=this[_0x4a8992(0x598)][_0x4a8992(0x36e)](_0x215939,![]),_0x4daa65=String(this['_actor']['paramValueByName'](_0x215939,!![]))[_0x4a8992(0x325)](/([%％])/i)):(_0x2f124f=this[_0x4a8992(0x2f0)][_0x4a8992(0x370)](_0x215939),_0x3aa704=this['_tempActor'][_0x4a8992(0x370)](_0x215939),_0x4daa65=_0x2f124f%0x1!==0x0||_0x3aa704%0x1!==0x0);const _0x2172d8=_0x2f124f,_0x2feb94=_0x3aa704,_0x12b389=_0x2feb94-_0x2172d8;let _0x38f3b5=_0x12b389;if(_0x4daa65)_0x38f3b5=Math[_0x4a8992(0x571)](_0x12b389*0x64)+'%';_0x12b389!==0x0&&(this[_0x4a8992(0x2ba)](ColorManager[_0x4a8992(0x532)](_0x12b389)),_0x38f3b5=(_0x12b389>0x0?_0x4a8992(0x5d1):'(%1)')['format'](_0x38f3b5),this[_0x4a8992(0x2e1)](_0x38f3b5,_0x1e5daa+_0x4e209f,_0x55b22f,_0x515a46,'left'));}},Window_EquipStatus[_0x4855d9(0x3d0)][_0x4855d9(0x3c0)]=function(_0xb49c15,_0x1fb9cc,_0x3c716d,_0x38196f,_0x38f9ec){const _0x535af2=_0x4855d9;if(VisuMZ['ItemsEquipsCore'][_0x535af2(0x4e9)][_0x535af2(0x625)][_0x535af2(0x3b2)]===![])return;_0x38f9ec=Math[_0x535af2(0x627)](_0x38f9ec||0x1,0x1);while(_0x38f9ec--){_0x38196f=_0x38196f||this[_0x535af2(0x4dc)](),this['contents'][_0x535af2(0x294)]=0xa0;const _0x371daa=ColorManager[_0x535af2(0x4dd)]();this[_0x535af2(0x45e)]['fillRect'](_0xb49c15+0x1,_0x1fb9cc+0x1,_0x3c716d-0x2,_0x38196f-0x2,_0x371daa),this[_0x535af2(0x45e)][_0x535af2(0x294)]=0xff;}},ColorManager[_0x4855d9(0x4dd)]=function(){const _0x3eecc0=_0x4855d9,_0x21b105=VisuMZ[_0x3eecc0(0x37f)][_0x3eecc0(0x4e9)][_0x3eecc0(0x625)];let _0x1a02b7=_0x21b105['BackRectColor']!==undefined?_0x21b105['BackRectColor']:0x13;return ColorManager[_0x3eecc0(0x3de)](_0x1a02b7);},VisuMZ['ItemsEquipsCore']['Window_EquipCommand_initialize']=Window_EquipCommand[_0x4855d9(0x3d0)][_0x4855d9(0x53b)],Window_EquipCommand['prototype']['initialize']=function(_0x7e9cee){const _0x272860=_0x4855d9;VisuMZ[_0x272860(0x37f)]['Window_EquipCommand_initialize'][_0x272860(0x60d)](this,_0x7e9cee),this['createCommandNameWindow'](_0x7e9cee);},Window_EquipCommand['prototype'][_0x4855d9(0x355)]=function(_0x39737c){const _0x4866c7=_0x4855d9,_0x214ad0=new Rectangle(0x0,0x0,_0x39737c[_0x4866c7(0x428)],_0x39737c[_0x4866c7(0x4be)]);this[_0x4866c7(0x34a)]=new Window_Base(_0x214ad0),this[_0x4866c7(0x34a)][_0x4866c7(0x200)]=0x0,this[_0x4866c7(0x366)](this[_0x4866c7(0x34a)]),this[_0x4866c7(0x331)]();},Window_EquipCommand[_0x4855d9(0x3d0)][_0x4855d9(0x1e4)]=function(){const _0x19a97f=_0x4855d9;Window_HorzCommand[_0x19a97f(0x3d0)][_0x19a97f(0x1e4)]['call'](this);if(this[_0x19a97f(0x34a)])this['updateCommandNameWindow']();},Window_EquipCommand[_0x4855d9(0x3d0)][_0x4855d9(0x331)]=function(){const _0x56c1dc=_0x4855d9,_0x415602=this[_0x56c1dc(0x34a)];_0x415602['contents'][_0x56c1dc(0x5bf)]();const _0x2ca688=this[_0x56c1dc(0x461)](this[_0x56c1dc(0x42b)]());if(_0x2ca688===_0x56c1dc(0x2cd)){const _0x4c130c=this[_0x56c1dc(0x54e)](this[_0x56c1dc(0x42b)]());let _0x5eb39c=this[_0x56c1dc(0x2c6)](this[_0x56c1dc(0x42b)]());_0x5eb39c=_0x5eb39c['replace'](/\\I\[(\d+)\]/gi,''),_0x415602[_0x56c1dc(0x35b)](),this['commandNameWindowDrawBackground'](_0x5eb39c,_0x4c130c),this[_0x56c1dc(0x485)](_0x5eb39c,_0x4c130c),this[_0x56c1dc(0x320)](_0x5eb39c,_0x4c130c);}},Window_EquipCommand[_0x4855d9(0x3d0)][_0x4855d9(0x5f5)]=function(_0x343e67,_0x1b3036){},Window_EquipCommand[_0x4855d9(0x3d0)][_0x4855d9(0x485)]=function(_0x43003e,_0x510e30){const _0x1942c0=_0x4855d9,_0x1cc563=this[_0x1942c0(0x34a)];_0x1cc563[_0x1942c0(0x2e1)](_0x43003e,0x0,_0x510e30['y'],_0x1cc563[_0x1942c0(0x47e)],_0x1942c0(0x589));},Window_EquipCommand['prototype'][_0x4855d9(0x320)]=function(_0x4565e4,_0x17aab6){const _0x2e54fa=_0x4855d9,_0x329b8b=this[_0x2e54fa(0x34a)],_0x235196=$gameSystem[_0x2e54fa(0x35a)](),_0x5846c3=_0x17aab6['x']+Math['floor'](_0x17aab6[_0x2e54fa(0x428)]/0x2)+_0x235196;_0x329b8b['x']=_0x329b8b[_0x2e54fa(0x428)]/-0x2+_0x5846c3,_0x329b8b['y']=Math['floor'](_0x17aab6['height']/0x2);},Window_EquipCommand[_0x4855d9(0x3d0)][_0x4855d9(0x3bc)]=function(){const _0x4f4591=_0x4855d9;return Imported['VisuMZ_0_CoreEngine']&&Window_HorzCommand['prototype'][_0x4f4591(0x3bc)][_0x4f4591(0x60d)](this);},Window_EquipCommand[_0x4855d9(0x3d0)][_0x4855d9(0x511)]=function(){const _0x313ce7=_0x4855d9;if(this[_0x313ce7(0x580)]()===_0x313ce7(0x39a))Window_HorzCommand[_0x313ce7(0x3d0)][_0x313ce7(0x511)][_0x313ce7(0x60d)](this);},Window_EquipCommand[_0x4855d9(0x3d0)][_0x4855d9(0x521)]=function(){const _0x2ca59f=_0x4855d9;!this['processCursorSpecialCheckModernControls']()&&Window_HorzCommand['prototype'][_0x2ca59f(0x521)][_0x2ca59f(0x60d)](this);},Window_EquipCommand[_0x4855d9(0x3d0)][_0x4855d9(0x2c3)]=function(){const _0x219ecd=_0x4855d9;if(!this['isCursorMovable']())return![];if(SceneManager[_0x219ecd(0x3a8)][_0x219ecd(0x204)]!==Scene_Equip)return![];return Input[_0x219ecd(0x242)](_0x219ecd(0x506))&&this['processDownCursorSpecialCheckModernControls'](),![];},Window_EquipCommand[_0x4855d9(0x3d0)][_0x4855d9(0x5b5)]=function(){const _0x2f53fa=_0x4855d9;this[_0x2f53fa(0x368)](),SceneManager[_0x2f53fa(0x3a8)][_0x2f53fa(0x4f6)](),SceneManager[_0x2f53fa(0x3a8)]['_slotWindow'][_0x2f53fa(0x349)](-0x1);},Window_EquipCommand[_0x4855d9(0x3d0)]['maxCols']=function(){const _0x3952f1=_0x4855d9;return this['_list']?this[_0x3952f1(0x243)]['length']:0x3;},Window_EquipCommand[_0x4855d9(0x3d0)][_0x4855d9(0x55c)]=function(){const _0xc26e9a=_0x4855d9;if(this[_0xc26e9a(0x5c1)]()&&this[_0xc26e9a(0x462)]&&SceneManager[_0xc26e9a(0x3a8)][_0xc26e9a(0x204)]===Scene_Equip){if(this['isHoverEnabled']()&&TouchInput[_0xc26e9a(0x39e)]())this['onTouchSelectModernControls'](![]);else TouchInput[_0xc26e9a(0x242)]()&&this['onTouchSelectModernControls'](!![]);TouchInput[_0xc26e9a(0x602)]()&&this[_0xc26e9a(0x22c)]();}},Window_EquipCommand[_0x4855d9(0x3d0)][_0x4855d9(0x210)]=function(_0x19616a){const _0x24472d=_0x4855d9;this['_doubleTouch']=![];const _0x483897=this[_0x24472d(0x42b)](),_0x46350f=this['hitIndex'](),_0x5bdba0=SceneManager[_0x24472d(0x3a8)][_0x24472d(0x441)];if(_0x5bdba0['isOpen']()&&_0x5bdba0[_0x24472d(0x462)]){if(_0x46350f>=0x0)_0x46350f===this[_0x24472d(0x42b)]()&&(this[_0x24472d(0x316)]=!![]),this[_0x24472d(0x248)](),this[_0x24472d(0x5fd)](_0x46350f);else _0x5bdba0['hitIndex']()>=0x0&&(this[_0x24472d(0x411)](),this[_0x24472d(0x426)]());}_0x19616a&&this[_0x24472d(0x42b)]()!==_0x483897&&this[_0x24472d(0x368)]();},Window_EquipCommand[_0x4855d9(0x3d0)]['makeCommandList']=function(){const _0x33dd71=_0x4855d9;this[_0x33dd71(0x609)](),this[_0x33dd71(0x5d4)](),this[_0x33dd71(0x283)]();},Window_EquipCommand['prototype'][_0x4855d9(0x592)]=function(){const _0x149b21=_0x4855d9;Window_HorzCommand[_0x149b21(0x3d0)][_0x149b21(0x592)][_0x149b21(0x60d)](this),this[_0x149b21(0x4c8)]();},Window_EquipCommand[_0x4855d9(0x3d0)][_0x4855d9(0x609)]=function(){const _0x5b1e8d=_0x4855d9;if(!this[_0x5b1e8d(0x4c1)]())return;const _0x5555fc=this[_0x5b1e8d(0x386)](),_0x205e9d=VisuMZ['ItemsEquipsCore'][_0x5b1e8d(0x4e9)][_0x5b1e8d(0x625)][_0x5b1e8d(0x4fb)],_0xcc9625=_0x5555fc===_0x5b1e8d(0x61e)?TextManager[_0x5b1e8d(0x2d9)]:_0x5b1e8d(0x419)[_0x5b1e8d(0x4b0)](_0x205e9d,TextManager[_0x5b1e8d(0x2d9)]),_0x1fdecc=this[_0x5b1e8d(0x20c)]();this[_0x5b1e8d(0x2f2)](_0xcc9625,_0x5b1e8d(0x39a),_0x1fdecc);},Window_EquipCommand[_0x4855d9(0x3d0)][_0x4855d9(0x4c1)]=function(){const _0x566e31=_0x4855d9;return!this[_0x566e31(0x3bc)]();},Window_EquipCommand[_0x4855d9(0x3d0)][_0x4855d9(0x20c)]=function(){return!![];},Window_EquipCommand['prototype'][_0x4855d9(0x5d4)]=function(){const _0x3660eb=_0x4855d9;if(!this[_0x3660eb(0x3b9)]())return;const _0x199457=this[_0x3660eb(0x386)](),_0x59c2ec=VisuMZ[_0x3660eb(0x37f)]['Settings'][_0x3660eb(0x625)][_0x3660eb(0x29c)],_0x2eeec7=_0x199457===_0x3660eb(0x61e)?TextManager['optimize']:_0x3660eb(0x419)[_0x3660eb(0x4b0)](_0x59c2ec,TextManager[_0x3660eb(0x473)]),_0xd6c203=this[_0x3660eb(0x27c)]();this['addCommand'](_0x2eeec7,_0x3660eb(0x473),_0xd6c203);},Window_EquipCommand[_0x4855d9(0x3d0)]['isOptimizeCommandAdded']=function(){const _0x290189=_0x4855d9;return VisuMZ[_0x290189(0x37f)][_0x290189(0x4e9)][_0x290189(0x625)][_0x290189(0x201)];},Window_EquipCommand['prototype'][_0x4855d9(0x27c)]=function(){return!![];},Window_EquipCommand['prototype'][_0x4855d9(0x283)]=function(){const _0x809622=_0x4855d9;if(!this[_0x809622(0x5b1)]())return;const _0x4f8edc=this['commandStyle'](),_0x3ea39e=VisuMZ[_0x809622(0x37f)][_0x809622(0x4e9)][_0x809622(0x625)][_0x809622(0x36a)],_0x33a39a=_0x4f8edc==='text'?TextManager['clear']:_0x809622(0x419)[_0x809622(0x4b0)](_0x3ea39e,TextManager[_0x809622(0x5bf)]),_0x49cdc9=this[_0x809622(0x33d)]();this['addCommand'](_0x33a39a,_0x809622(0x5bf),_0x49cdc9);},Window_EquipCommand[_0x4855d9(0x3d0)]['isClearCommandAdded']=function(){const _0xcd47a1=_0x4855d9;return VisuMZ[_0xcd47a1(0x37f)][_0xcd47a1(0x4e9)]['EquipScene'][_0xcd47a1(0x451)];},Window_EquipCommand[_0x4855d9(0x3d0)][_0x4855d9(0x33d)]=function(){return!![];},Window_EquipCommand[_0x4855d9(0x3d0)]['itemTextAlign']=function(){const _0x79ccb5=_0x4855d9;return VisuMZ['ItemsEquipsCore'][_0x79ccb5(0x4e9)]['EquipScene'][_0x79ccb5(0x1f3)];},Window_EquipCommand['prototype'][_0x4855d9(0x4a2)]=function(_0x31d468){const _0x30596a=_0x4855d9,_0x4d34f4=this[_0x30596a(0x461)](_0x31d468);if(_0x4d34f4===_0x30596a(0x4a5))this[_0x30596a(0x350)](_0x31d468);else _0x4d34f4===_0x30596a(0x2cd)?this[_0x30596a(0x365)](_0x31d468):Window_HorzCommand['prototype'][_0x30596a(0x4a2)][_0x30596a(0x60d)](this,_0x31d468);},Window_EquipCommand[_0x4855d9(0x3d0)][_0x4855d9(0x386)]=function(){const _0x6166de=_0x4855d9;return VisuMZ[_0x6166de(0x37f)][_0x6166de(0x4e9)][_0x6166de(0x625)]['CmdStyle'];},Window_EquipCommand[_0x4855d9(0x3d0)][_0x4855d9(0x461)]=function(_0x1c2878){const _0x36dd7c=_0x4855d9;if(_0x1c2878<0x0)return _0x36dd7c(0x61e);const _0x126c94=this['commandStyle']();if(_0x126c94!=='auto')return _0x126c94;else{if(this[_0x36dd7c(0x44f)]()>0x0){const _0x2ed14e=this[_0x36dd7c(0x2c6)](_0x1c2878);if(_0x2ed14e[_0x36dd7c(0x325)](/\\I\[(\d+)\]/i)){const _0x4064ed=this['itemLineRect'](_0x1c2878),_0x5cede4=this[_0x36dd7c(0x3ca)](_0x2ed14e)[_0x36dd7c(0x428)];return _0x5cede4<=_0x4064ed[_0x36dd7c(0x428)]?_0x36dd7c(0x4a5):'icon';}}}return _0x36dd7c(0x61e);},Window_EquipCommand['prototype'][_0x4855d9(0x350)]=function(_0x4b4556){const _0x512640=_0x4855d9,_0x1d9abc=this[_0x512640(0x54e)](_0x4b4556),_0x197675=this['commandName'](_0x4b4556),_0x4e1c5e=this[_0x512640(0x3ca)](_0x197675)[_0x512640(0x428)];this['changePaintOpacity'](this[_0x512640(0x53d)](_0x4b4556));const _0x1ed876=this[_0x512640(0x50b)]();if(_0x1ed876===_0x512640(0x4d8))this[_0x512640(0x275)](_0x197675,_0x1d9abc['x']+_0x1d9abc[_0x512640(0x428)]-_0x4e1c5e,_0x1d9abc['y'],_0x4e1c5e);else{if(_0x1ed876===_0x512640(0x589)){const _0x9525c3=_0x1d9abc['x']+Math[_0x512640(0x4e7)]((_0x1d9abc[_0x512640(0x428)]-_0x4e1c5e)/0x2);this['drawTextEx'](_0x197675,_0x9525c3,_0x1d9abc['y'],_0x4e1c5e);}else this[_0x512640(0x275)](_0x197675,_0x1d9abc['x'],_0x1d9abc['y'],_0x4e1c5e);}},Window_EquipCommand[_0x4855d9(0x3d0)]['drawItemStyleIcon']=function(_0x19c8cd){const _0x44587a=_0x4855d9;this[_0x44587a(0x2c6)](_0x19c8cd)['match'](/\\I\[(\d+)\]/i);const _0x4b2866=Number(RegExp['$1'])||0x0,_0x285f4f=this[_0x44587a(0x54e)](_0x19c8cd),_0x150140=_0x285f4f['x']+Math[_0x44587a(0x4e7)]((_0x285f4f[_0x44587a(0x428)]-ImageManager[_0x44587a(0x207)])/0x2),_0x293675=_0x285f4f['y']+(_0x285f4f['height']-ImageManager[_0x44587a(0x449)])/0x2;this['drawIcon'](_0x4b2866,_0x150140,_0x293675);},Window_EquipCommand[_0x4855d9(0x3d0)][_0x4855d9(0x5ee)]=function(){const _0x328f0e=_0x4855d9,_0x158b70=SceneManager[_0x328f0e(0x3a8)];if(_0x158b70&&_0x158b70[_0x328f0e(0x5ea)])return _0x158b70['user']();return null;},Window_EquipCommand[_0x4855d9(0x3d0)][_0x4855d9(0x376)]=function(){const _0x2da7fa=_0x4855d9;Window_Command[_0x2da7fa(0x3d0)][_0x2da7fa(0x376)][_0x2da7fa(0x60d)](this),this[_0x2da7fa(0x3fc)][_0x2da7fa(0x274)](this[_0x2da7fa(0x3c9)]());},Window_EquipCommand['prototype'][_0x4855d9(0x3c9)]=function(){const _0x427f96=_0x4855d9,_0x53d977=this['currentSymbol']();switch(_0x53d977){case _0x427f96(0x39a):return TextManager[_0x427f96(0x27d)]['helpDesc'][_0x427f96(0x39a)];case _0x427f96(0x473):return TextManager[_0x427f96(0x27d)][_0x427f96(0x1ec)][_0x427f96(0x473)];case'clear':return TextManager[_0x427f96(0x27d)][_0x427f96(0x1ec)][_0x427f96(0x5bf)];default:return'';}},Window_EquipSlot[_0x4855d9(0x3d0)]['isUseModernControls']=function(){const _0x25055b=_0x4855d9;return Imported[_0x25055b(0x20f)]&&Window_HorzCommand['prototype'][_0x25055b(0x3bc)][_0x25055b(0x60d)](this);},Window_EquipSlot[_0x4855d9(0x3d0)][_0x4855d9(0x248)]=function(){const _0x7f60a4=_0x4855d9;Window_StatusBase[_0x7f60a4(0x3d0)][_0x7f60a4(0x248)]['call'](this),this[_0x7f60a4(0x1e4)]();},Window_EquipSlot[_0x4855d9(0x3d0)][_0x4855d9(0x527)]=function(){const _0x28515a=_0x4855d9;Window_StatusBase[_0x28515a(0x3d0)][_0x28515a(0x527)][_0x28515a(0x60d)](this),this[_0x28515a(0x22e)]();},Window_EquipSlot[_0x4855d9(0x3d0)]['checkShiftRemoveShortcut']=function(){const _0x5da3ce=_0x4855d9;if(!this[_0x5da3ce(0x289)]())return;if(Input[_0x5da3ce(0x242)](_0x5da3ce(0x1ee))&&this[_0x5da3ce(0x42c)]()){const _0x46b383=SceneManager['_scene']['_actor'];_0x46b383&&(this[_0x5da3ce(0x5dc)](this[_0x5da3ce(0x42b)]())?(this[_0x5da3ce(0x3a4)](),this[_0x5da3ce(0x376)]()):this['playBuzzerSound']());}},Window_EquipSlot[_0x4855d9(0x3d0)]['canShiftRemoveEquipment']=function(_0x104a55){const _0x23574e=_0x4855d9,_0x4c34e6=SceneManager[_0x23574e(0x3a8)][_0x23574e(0x2f0)];if(!_0x4c34e6)return;if(!_0x4c34e6[_0x23574e(0x329)](_0x104a55))return![];const _0x1df71d=_0x4c34e6[_0x23574e(0x61a)]()[_0x104a55];if(_0x4c34e6[_0x23574e(0x298)]()[_0x23574e(0x5a2)](_0x1df71d))return![];return!![];;},Window_EquipSlot[_0x4855d9(0x3d0)][_0x4855d9(0x3a4)]=function(){const _0x36bef2=_0x4855d9;SoundManager[_0x36bef2(0x436)]();const _0x54dd48=SceneManager[_0x36bef2(0x3a8)]['_actor'];_0x54dd48['changeEquip'](this[_0x36bef2(0x42b)](),null),this[_0x36bef2(0x592)](),this[_0x36bef2(0x2be)]['refresh'](),this[_0x36bef2(0x1e4)]();const _0x2411be=SceneManager['_scene'][_0x36bef2(0x416)];if(_0x2411be)_0x2411be[_0x36bef2(0x592)]();},Window_EquipSlot[_0x4855d9(0x3d0)][_0x4855d9(0x289)]=function(){const _0x347711=_0x4855d9;if(!this[_0x347711(0x53c)])return![];if(!VisuMZ[_0x347711(0x37f)][_0x347711(0x4e9)]['EquipScene'][_0x347711(0x5f1)])return![];return!![];},Window_EquipSlot[_0x4855d9(0x3d0)]['processCursorMoveModernControls']=function(){const _0x4ae675=_0x4855d9;!this['processCursorSpecialCheckModernControls']()&&Window_StatusBase[_0x4ae675(0x3d0)][_0x4ae675(0x521)]['call'](this);},Window_EquipSlot[_0x4855d9(0x3d0)]['processCursorSpecialCheckModernControls']=function(){const _0x349296=_0x4855d9;if(!this[_0x349296(0x2e2)]())return![];if(SceneManager['_scene'][_0x349296(0x204)]!==Scene_Equip)return![];if(this[_0x349296(0x4a0)]())return this[_0x349296(0x368)](),Input['clear'](),SceneManager[_0x349296(0x3a8)][_0x349296(0x4a4)](),![];else{if(Input['isRepeated']('down')){const _0x504963=this[_0x349296(0x42b)]();return Input['isPressed'](_0x349296(0x1ee))?this['cursorPagedown']():this['cursorDown'](Input['isTriggered'](_0x349296(0x506))),this[_0x349296(0x42b)]()!==_0x504963&&this[_0x349296(0x368)](),!![];}else{if(this[_0x349296(0x591)]()&&Input[_0x349296(0x242)](_0x349296(0x1ee)))return!![];}}return![];},Window_EquipSlot[_0x4855d9(0x3d0)]['allowCommandWindowCursorUp']=function(){const _0x17cbd9=_0x4855d9;if(this[_0x17cbd9(0x42b)]()!==0x0)return![];const _0x3613b3=VisuMZ[_0x17cbd9(0x37f)][_0x17cbd9(0x4e9)][_0x17cbd9(0x625)];if(!_0x3613b3[_0x17cbd9(0x201)]&&!_0x3613b3[_0x17cbd9(0x451)])return![];return Input['isTriggered']('up');},Window_EquipSlot[_0x4855d9(0x3d0)]['isShiftShortcutKeyForRemove']=function(){const _0x3e121e=_0x4855d9;return VisuMZ['ItemsEquipsCore'][_0x3e121e(0x4e9)]['EquipScene'][_0x3e121e(0x5f1)];},Window_EquipSlot['prototype'][_0x4855d9(0x55c)]=function(){const _0x18caec=_0x4855d9;if(this[_0x18caec(0x5c1)]()&&this['visible']&&SceneManager['_scene'][_0x18caec(0x204)]===Scene_Equip){if(this[_0x18caec(0x418)]()&&TouchInput[_0x18caec(0x39e)]())this[_0x18caec(0x210)](![]);else TouchInput[_0x18caec(0x242)]()&&this['onTouchSelectModernControls'](!![]);if(TouchInput[_0x18caec(0x602)]())this[_0x18caec(0x22c)]();else{if(TouchInput[_0x18caec(0x4ff)]()){const _0x32d3c2=VisuMZ[_0x18caec(0x37f)]['Settings']['EquipScene'];this[_0x18caec(0x3bc)]()&&this['active']&&!_0x32d3c2[_0x18caec(0x201)]&&!_0x32d3c2[_0x18caec(0x451)]?(SoundManager[_0x18caec(0x2d6)](),SceneManager[_0x18caec(0x53a)]()):this[_0x18caec(0x596)]();}}}},Window_EquipSlot['prototype'][_0x4855d9(0x210)]=function(_0x39365f){const _0x36b219=_0x4855d9;this[_0x36b219(0x316)]=![];const _0xf6651e=this[_0x36b219(0x42b)](),_0x135291=this[_0x36b219(0x2fd)](),_0x33c7e2=SceneManager['_scene'][_0x36b219(0x261)];if(_0x33c7e2[_0x36b219(0x5c1)]()&&_0x33c7e2[_0x36b219(0x462)]){if(_0x135291>=0x0)_0x135291===this[_0x36b219(0x42b)]()&&(this[_0x36b219(0x316)]=!![]),this['activate'](),this[_0x36b219(0x5fd)](_0x135291),_0x33c7e2[_0x36b219(0x411)]();else _0x33c7e2[_0x36b219(0x2fd)]()>=0x0&&(this[_0x36b219(0x411)](),this['deselect'](),_0x33c7e2[_0x36b219(0x248)]());}_0x39365f&&this['index']()!==_0xf6651e&&this[_0x36b219(0x368)]();},Window_EquipSlot[_0x4855d9(0x3d0)][_0x4855d9(0x3d7)]=function(){const _0x51d047=_0x4855d9;return this[_0x51d047(0x42b)]();},VisuMZ[_0x4855d9(0x37f)]['Window_EquipSlot_isEnabled']=Window_EquipSlot[_0x4855d9(0x3d0)]['isEnabled'],Window_EquipSlot[_0x4855d9(0x3d0)]['isEnabled']=function(_0x1cd8d9){const _0x5c08f2=_0x4855d9;if(this['maxItems']()<=0x0)return![];return VisuMZ[_0x5c08f2(0x37f)]['Window_EquipSlot_isEnabled'][_0x5c08f2(0x60d)](this,_0x1cd8d9);},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x453)]=Window_EquipItem[_0x4855d9(0x3d0)][_0x4855d9(0x5a2)],Window_EquipItem['prototype']['includes']=function(_0x66163e){const _0x36e333=_0x4855d9;if(_0x66163e===null&&this[_0x36e333(0x298)]()[_0x36e333(0x5a2)](this[_0x36e333(0x30c)]()))return![];else{$gameTemp['_checkEquipRequirements']=!![];let _0x51be92=VisuMZ[_0x36e333(0x37f)]['Window_EquipItem_includes'][_0x36e333(0x60d)](this,_0x66163e);if(!_0x51be92&&_0x66163e&&DataManager[_0x36e333(0x400)](_0x66163e)){const _0x557594=_0x66163e[_0x36e333(0x23a)]||0x0;if(this['_actor']&&this[_0x36e333(0x2f0)][_0x36e333(0x4f7)](_0x557594)){const _0x1ffbce=DataManager[_0x36e333(0x2fa)](_0x66163e);_0x1ffbce[_0x36e333(0x5a2)](this[_0x36e333(0x30c)]())&&(_0x51be92=!![]);}}return $gameTemp[_0x36e333(0x465)]=undefined,_0x51be92;}},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x622)]=Window_EquipItem[_0x4855d9(0x3d0)]['isEnabled'],Window_EquipItem[_0x4855d9(0x3d0)][_0x4855d9(0x263)]=function(_0x4b4661){const _0x47338e=_0x4855d9;if(_0x4b4661&&this[_0x47338e(0x2f0)]){if(this[_0x47338e(0x20b)](_0x4b4661))return![];if(this[_0x47338e(0x332)](_0x4b4661))return![];if(this[_0x47338e(0x3e8)](_0x4b4661))return![];if(!this[_0x47338e(0x2f0)][_0x47338e(0x446)](_0x4b4661))return![];}if(!_0x4b4661)return!this[_0x47338e(0x298)]()[_0x47338e(0x5a2)](this[_0x47338e(0x30c)]());return VisuMZ[_0x47338e(0x37f)][_0x47338e(0x622)][_0x47338e(0x60d)](this,_0x4b4661);},Window_EquipItem['prototype']['itemHasEquipLimit']=function(_0x11df25){const _0xcf4742=_0x4855d9,_0x2f89f0=_0x11df25['note'];if(_0x2f89f0[_0xcf4742(0x325)](/<EQUIP COPY LIMIT:[ ](\d+)>/i)){const _0x412fe9=Number(RegExp['$1'])||0x1;let _0x52a8bb=0x0;const _0x3b37ed=this[_0xcf4742(0x2f0)][_0xcf4742(0x483)](),_0x624ea5=SceneManager[_0xcf4742(0x3a8)][_0xcf4742(0x441)]['equipSlotIndex']();_0x3b37ed[_0x624ea5]=null;for(const _0x10f0bc of _0x3b37ed){if(!_0x10f0bc)continue;if(DataManager[_0xcf4742(0x405)](_0x11df25)===DataManager[_0xcf4742(0x405)](_0x10f0bc)){if(_0x11df25['id']===_0x10f0bc['id'])_0x52a8bb+=0x1;}}return _0x52a8bb>=_0x412fe9;}else return![];},Window_EquipItem['prototype'][_0x4855d9(0x332)]=function(_0x2b5cd4){const _0x8c6e32=_0x4855d9;if(!DataManager[_0x8c6e32(0x405)](_0x2b5cd4))return![];const _0x18c882=/<EQUIP WEAPON TYPE LIMIT:[ ](\d+)>/i;let _0x33031e=0x0;const _0x5b9b83=this['_actor'][_0x8c6e32(0x483)](),_0x59da87=SceneManager[_0x8c6e32(0x3a8)][_0x8c6e32(0x441)][_0x8c6e32(0x3d7)]();_0x5b9b83[_0x59da87]=null;for(const _0x11bf56 of _0x5b9b83){if(!_0x11bf56)continue;if(!DataManager['isWeapon'](_0x11bf56))continue;if(_0x2b5cd4[_0x8c6e32(0x2c9)]===_0x11bf56[_0x8c6e32(0x2c9)]){_0x33031e+=0x1;if(_0x2b5cd4[_0x8c6e32(0x37a)][_0x8c6e32(0x325)](_0x18c882)){const _0x568934=Number(RegExp['$1'])||0x1;if(_0x33031e>=_0x568934)return!![];}if(_0x11bf56[_0x8c6e32(0x37a)]['match'](_0x18c882)){const _0x2fd7f8=Number(RegExp['$1'])||0x1;if(_0x33031e>=_0x2fd7f8)return!![];}}}return![];},Window_EquipItem[_0x4855d9(0x3d0)][_0x4855d9(0x3e8)]=function(_0x18884f){const _0x1982be=_0x4855d9;if(!DataManager[_0x1982be(0x400)](_0x18884f))return![];const _0x438e7c=/<EQUIP ARMOR TYPE LIMIT:[ ](\d+)>/i;let _0x454a4c=0x0;const _0x22a4e2=this['_actor']['equips'](),_0x1e15e6=SceneManager['_scene'][_0x1982be(0x441)]['equipSlotIndex']();_0x22a4e2[_0x1e15e6]=null;for(const _0x2645ad of _0x22a4e2){if(!_0x2645ad)continue;if(!DataManager[_0x1982be(0x400)](_0x2645ad))continue;if(_0x18884f['atypeId']===_0x2645ad['atypeId']){_0x454a4c+=0x1;if(_0x18884f[_0x1982be(0x37a)][_0x1982be(0x325)](_0x438e7c)){const _0x3d0f7b=Number(RegExp['$1'])||0x1;if(_0x454a4c>=_0x3d0f7b)return!![];}if(_0x2645ad['note'][_0x1982be(0x325)](_0x438e7c)){const _0x2d0402=Number(RegExp['$1'])||0x1;if(_0x454a4c>=_0x2d0402)return!![];}}}return![];},Window_EquipItem['prototype'][_0x4855d9(0x298)]=function(){const _0x41db29=_0x4855d9;return VisuMZ['ItemsEquipsCore'][_0x41db29(0x4e9)][_0x41db29(0x625)][_0x41db29(0x429)];},Window_EquipItem[_0x4855d9(0x3d0)][_0x4855d9(0x4a2)]=function(_0x1b3d88){const _0x389992=_0x4855d9,_0xb4be26=this[_0x389992(0x574)](_0x1b3d88);_0xb4be26?Window_ItemList['prototype'][_0x389992(0x4a2)][_0x389992(0x60d)](this,_0x1b3d88):this[_0x389992(0x618)](_0x1b3d88);},Window_EquipItem['prototype'][_0x4855d9(0x618)]=function(_0x1a4fd9){const _0x2f406f=_0x4855d9;this[_0x2f406f(0x372)](this['isEnabled'](null));const _0x4a54c8=ImageManager[_0x2f406f(0x5e6)]||0x20,_0x216e98=_0x4a54c8-ImageManager['iconWidth'],_0x101c46=_0x4a54c8+0x4,_0x539bae=VisuMZ[_0x2f406f(0x37f)][_0x2f406f(0x4e9)]['EquipScene'],_0x2870f0=this[_0x2f406f(0x54e)](_0x1a4fd9),_0x530fcb=_0x2870f0['y']+(this['lineHeight']()-ImageManager[_0x2f406f(0x449)])/0x2,_0x27478f=Math[_0x2f406f(0x627)](0x0,_0x2870f0[_0x2f406f(0x428)]-_0x101c46);this[_0x2f406f(0x3ec)](),this[_0x2f406f(0x347)](_0x539bae[_0x2f406f(0x237)],_0x2870f0['x']+Math[_0x2f406f(0x31d)](_0x216e98/0x2),_0x530fcb),this[_0x2f406f(0x2e1)](_0x539bae[_0x2f406f(0x2b8)],_0x2870f0['x']+_0x101c46,_0x2870f0['y'],_0x27478f),this['changePaintOpacity'](!![]);},Window_EquipItem[_0x4855d9(0x3d0)][_0x4855d9(0x376)]=function(){const _0xcba0c3=_0x4855d9;Window_ItemList[_0xcba0c3(0x3d0)][_0xcba0c3(0x376)][_0xcba0c3(0x60d)](this);if(this[_0xcba0c3(0x2f0)]&&this[_0xcba0c3(0x416)]&&this['_slotId']>=0x0){const _0x5b3c0d=JsonEx['makeDeepCopy'](this[_0xcba0c3(0x2f0)]);_0x5b3c0d[_0xcba0c3(0x598)]=!![],_0x5b3c0d[_0xcba0c3(0x494)](this['_slotId'],this[_0xcba0c3(0x42c)]()),this['_statusWindow'][_0xcba0c3(0x61c)](_0x5b3c0d);}},VisuMZ['ItemsEquipsCore'][_0x4855d9(0x2f4)]=Window_ShopCommand[_0x4855d9(0x3d0)]['initialize'],Window_ShopCommand['prototype'][_0x4855d9(0x53b)]=function(_0x35c8c2){const _0x49e1e9=_0x4855d9;VisuMZ[_0x49e1e9(0x37f)][_0x49e1e9(0x2f4)][_0x49e1e9(0x60d)](this,_0x35c8c2),this[_0x49e1e9(0x355)](_0x35c8c2);},Window_ShopCommand[_0x4855d9(0x3d0)][_0x4855d9(0x355)]=function(_0x5ab060){const _0xfb4846=_0x4855d9,_0x16e438=new Rectangle(0x0,0x0,_0x5ab060['width'],_0x5ab060[_0xfb4846(0x4be)]);this[_0xfb4846(0x34a)]=new Window_Base(_0x16e438),this[_0xfb4846(0x34a)][_0xfb4846(0x200)]=0x0,this[_0xfb4846(0x366)](this[_0xfb4846(0x34a)]),this[_0xfb4846(0x331)]();},Window_ShopCommand['prototype'][_0x4855d9(0x1e4)]=function(){const _0x1c2f8b=_0x4855d9;Window_HorzCommand[_0x1c2f8b(0x3d0)][_0x1c2f8b(0x1e4)][_0x1c2f8b(0x60d)](this);if(this[_0x1c2f8b(0x34a)])this['updateCommandNameWindow']();},Window_ShopCommand[_0x4855d9(0x3d0)][_0x4855d9(0x331)]=function(){const _0x544384=_0x4855d9,_0x14b2fc=this[_0x544384(0x34a)];_0x14b2fc[_0x544384(0x45e)][_0x544384(0x5bf)]();const _0x5d9a9c=this[_0x544384(0x461)](this[_0x544384(0x42b)]());if(_0x5d9a9c===_0x544384(0x2cd)){const _0x116533=this[_0x544384(0x54e)](this['index']());let _0x34c043=this[_0x544384(0x2c6)](this['index']());_0x34c043=_0x34c043[_0x544384(0x2bc)](/\\I\[(\d+)\]/gi,''),_0x14b2fc['resetFontSettings'](),this[_0x544384(0x5f5)](_0x34c043,_0x116533),this['commandNameWindowDrawText'](_0x34c043,_0x116533),this[_0x544384(0x320)](_0x34c043,_0x116533);}},Window_ShopCommand[_0x4855d9(0x3d0)][_0x4855d9(0x5f5)]=function(_0x41edd3,_0xcee60d){},Window_ShopCommand[_0x4855d9(0x3d0)][_0x4855d9(0x485)]=function(_0x2f95fc,_0x264a55){const _0x3c6427=_0x4855d9,_0x479e01=this['_commandNameWindow'];_0x479e01[_0x3c6427(0x2e1)](_0x2f95fc,0x0,_0x264a55['y'],_0x479e01[_0x3c6427(0x47e)],'center');},Window_ShopCommand[_0x4855d9(0x3d0)][_0x4855d9(0x320)]=function(_0x547627,_0x3cc5ed){const _0x312222=_0x4855d9,_0x12926f=this[_0x312222(0x34a)],_0x2a2a7b=$gameSystem[_0x312222(0x35a)](),_0x4ae23b=_0x3cc5ed['x']+Math[_0x312222(0x4e7)](_0x3cc5ed[_0x312222(0x428)]/0x2)+_0x2a2a7b;_0x12926f['x']=_0x12926f['width']/-0x2+_0x4ae23b,_0x12926f['y']=Math[_0x312222(0x4e7)](_0x3cc5ed[_0x312222(0x4be)]/0x2);},Window_ShopCommand[_0x4855d9(0x3d0)][_0x4855d9(0x231)]=function(){const _0x3d20f3=_0x4855d9;return this['_list']?this[_0x3d20f3(0x243)][_0x3d20f3(0x523)]:0x3;},Window_ShopCommand['prototype'][_0x4855d9(0x5a4)]=function(){const _0x1fb4b9=_0x4855d9;return VisuMZ[_0x1fb4b9(0x37f)]['Settings']['ShopScene'][_0x1fb4b9(0x528)];},Window_ShopCommand[_0x4855d9(0x3d0)][_0x4855d9(0x338)]=function(){const _0x3d84cc=_0x4855d9;this[_0x3d84cc(0x468)](),this[_0x3d84cc(0x5eb)](),this[_0x3d84cc(0x238)]();},Window_ShopCommand[_0x4855d9(0x3d0)][_0x4855d9(0x592)]=function(){const _0x38a994=_0x4855d9;Window_HorzCommand[_0x38a994(0x3d0)][_0x38a994(0x592)][_0x38a994(0x60d)](this),this['refreshCursor']();},Window_ShopCommand[_0x4855d9(0x3d0)][_0x4855d9(0x468)]=function(){const _0x290201=_0x4855d9,_0x29bae8=this[_0x290201(0x386)](),_0x13cb3b=VisuMZ[_0x290201(0x37f)]['Settings']['ShopScene']['CmdIconBuy'],_0x46cbc0=_0x29bae8===_0x290201(0x61e)?TextManager[_0x290201(0x225)]:'\x5cI[%1]%2'[_0x290201(0x4b0)](_0x13cb3b,TextManager[_0x290201(0x225)]),_0x2cc3ac=this['isBuyCommandEnabled']();if(this['hideDisabledCommands']()&&!_0x2cc3ac)return;this['addCommand'](_0x46cbc0,'buy',_0x2cc3ac);},Window_ShopCommand['prototype'][_0x4855d9(0x3f7)]=function(){const _0x325f0a=_0x4855d9;return SceneManager[_0x325f0a(0x3a8)][_0x325f0a(0x204)]===Scene_Shop?SceneManager[_0x325f0a(0x3a8)]['_goodsCount']>0x0:!![];},Window_ShopCommand[_0x4855d9(0x3d0)][_0x4855d9(0x5eb)]=function(){const _0x4499e2=_0x4855d9,_0x4579fb=this[_0x4499e2(0x386)](),_0x34c4ee=VisuMZ[_0x4499e2(0x37f)][_0x4499e2(0x4e9)][_0x4499e2(0x486)][_0x4499e2(0x5c7)],_0x412df0=_0x4579fb===_0x4499e2(0x61e)?TextManager[_0x4499e2(0x4da)]:'\x5cI[%1]%2'[_0x4499e2(0x4b0)](_0x34c4ee,TextManager['sell']),_0x3657c3=this[_0x4499e2(0x40c)]();if(this[_0x4499e2(0x5a4)]()&&!_0x3657c3)return;this[_0x4499e2(0x2f2)](_0x412df0,_0x4499e2(0x4da),_0x3657c3);},Window_ShopCommand[_0x4855d9(0x3d0)][_0x4855d9(0x40c)]=function(){return!this['_purchaseOnly'];},Window_ShopCommand[_0x4855d9(0x3d0)]['addCancelCommand']=function(){const _0x32d5e0=_0x4855d9,_0xf30e3c=this[_0x32d5e0(0x386)](),_0x2df4ee=VisuMZ[_0x32d5e0(0x37f)][_0x32d5e0(0x4e9)]['ShopScene']['CmdIconCancel'],_0x2fe36c=VisuMZ[_0x32d5e0(0x37f)][_0x32d5e0(0x4e9)]['ShopScene'][_0x32d5e0(0x31b)],_0x2e264d=_0xf30e3c===_0x32d5e0(0x61e)?_0x2fe36c:_0x32d5e0(0x419)[_0x32d5e0(0x4b0)](_0x2df4ee,_0x2fe36c);this[_0x32d5e0(0x2f2)](_0x2e264d,_0x32d5e0(0x5aa));},Window_ShopCommand[_0x4855d9(0x3d0)]['itemTextAlign']=function(){const _0xa9b582=_0x4855d9;return VisuMZ[_0xa9b582(0x37f)][_0xa9b582(0x4e9)][_0xa9b582(0x486)][_0xa9b582(0x1f3)];},Window_ShopCommand[_0x4855d9(0x3d0)][_0x4855d9(0x4a2)]=function(_0x3e555d){const _0x22cf30=_0x4855d9,_0xcc6dcb=this['commandStyleCheck'](_0x3e555d);if(_0xcc6dcb===_0x22cf30(0x4a5))this[_0x22cf30(0x350)](_0x3e555d);else _0xcc6dcb===_0x22cf30(0x2cd)?this[_0x22cf30(0x365)](_0x3e555d):Window_HorzCommand[_0x22cf30(0x3d0)]['drawItem'][_0x22cf30(0x60d)](this,_0x3e555d);},Window_ShopCommand[_0x4855d9(0x3d0)][_0x4855d9(0x386)]=function(){const _0x2491f0=_0x4855d9;return VisuMZ['ItemsEquipsCore'][_0x2491f0(0x4e9)][_0x2491f0(0x486)]['CmdStyle'];},Window_ShopCommand['prototype']['commandStyleCheck']=function(_0x2c70ea){const _0x49b15b=_0x4855d9;if(_0x2c70ea<0x0)return _0x49b15b(0x61e);const _0x11d7ed=this[_0x49b15b(0x386)]();if(_0x11d7ed!==_0x49b15b(0x3bd))return _0x11d7ed;else{if(this[_0x49b15b(0x44f)]()>0x0){const _0x594dd0=this[_0x49b15b(0x2c6)](_0x2c70ea);if(_0x594dd0[_0x49b15b(0x325)](/\\I\[(\d+)\]/i)){const _0x33eba0=this[_0x49b15b(0x54e)](_0x2c70ea),_0x1e7f28=this[_0x49b15b(0x3ca)](_0x594dd0)[_0x49b15b(0x428)];return _0x1e7f28<=_0x33eba0['width']?_0x49b15b(0x4a5):_0x49b15b(0x2cd);}}}return _0x49b15b(0x61e);},Window_ShopCommand[_0x4855d9(0x3d0)]['drawItemStyleIconText']=function(_0x2d8cc1){const _0x2259ef=_0x4855d9,_0x111223=this[_0x2259ef(0x54e)](_0x2d8cc1),_0x59f12c=this[_0x2259ef(0x2c6)](_0x2d8cc1),_0x96ea4a=this[_0x2259ef(0x3ca)](_0x59f12c)[_0x2259ef(0x428)];this[_0x2259ef(0x372)](this[_0x2259ef(0x53d)](_0x2d8cc1));const _0x51b952=this[_0x2259ef(0x50b)]();if(_0x51b952===_0x2259ef(0x4d8))this[_0x2259ef(0x275)](_0x59f12c,_0x111223['x']+_0x111223[_0x2259ef(0x428)]-_0x96ea4a,_0x111223['y'],_0x96ea4a);else{if(_0x51b952===_0x2259ef(0x589)){const _0x143b7b=_0x111223['x']+Math['floor']((_0x111223['width']-_0x96ea4a)/0x2);this[_0x2259ef(0x275)](_0x59f12c,_0x143b7b,_0x111223['y'],_0x96ea4a);}else this[_0x2259ef(0x275)](_0x59f12c,_0x111223['x'],_0x111223['y'],_0x96ea4a);}},Window_ShopCommand[_0x4855d9(0x3d0)][_0x4855d9(0x365)]=function(_0x2c9774){const _0x5ef940=_0x4855d9;this[_0x5ef940(0x2c6)](_0x2c9774)[_0x5ef940(0x325)](/\\I\[(\d+)\]/i);const _0x5866ae=Number(RegExp['$1'])||0x0,_0x10687c=this[_0x5ef940(0x54e)](_0x2c9774),_0x3ac25f=_0x10687c['x']+Math[_0x5ef940(0x4e7)]((_0x10687c['width']-ImageManager[_0x5ef940(0x207)])/0x2),_0x11c1c6=_0x10687c['y']+(_0x10687c[_0x5ef940(0x4be)]-ImageManager[_0x5ef940(0x449)])/0x2;this[_0x5ef940(0x347)](_0x5866ae,_0x3ac25f,_0x11c1c6);},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x385)]=Window_ShopBuy[_0x4855d9(0x3d0)][_0x4855d9(0x592)],Window_ShopBuy[_0x4855d9(0x3d0)][_0x4855d9(0x592)]=function(){const _0x4d3ff9=_0x4855d9;this[_0x4d3ff9(0x540)](),VisuMZ[_0x4d3ff9(0x37f)][_0x4d3ff9(0x385)][_0x4d3ff9(0x60d)](this);},Window_ShopBuy[_0x4855d9(0x3d0)][_0x4855d9(0x540)]=function(){const _0x7db4fb=_0x4855d9;SceneManager[_0x7db4fb(0x3a8)][_0x7db4fb(0x204)]===Scene_Shop&&(this['_money']=SceneManager[_0x7db4fb(0x3a8)][_0x7db4fb(0x2a9)]());},VisuMZ['ItemsEquipsCore'][_0x4855d9(0x4d4)]=Window_ShopBuy[_0x4855d9(0x3d0)][_0x4855d9(0x448)],Window_ShopBuy[_0x4855d9(0x3d0)][_0x4855d9(0x448)]=function(_0x151d1f){const _0xbcad68=_0x4855d9;if(!_0x151d1f)return 0x0;let _0x8e749c=VisuMZ[_0xbcad68(0x37f)][_0xbcad68(0x4d4)][_0xbcad68(0x60d)](this,_0x151d1f);return Math[_0xbcad68(0x627)](0x0,this['modifiedBuyPriceItemsEquipsCore'](_0x151d1f,_0x8e749c));},Window_ShopBuy[_0x4855d9(0x3d0)]['modifiedBuyPriceItemsEquipsCore']=function(_0x33f7ed,_0x4f2943){const _0x574cf8=_0x4855d9,_0x1486ab=_0x33f7ed['note']||'';if(_0x1486ab[_0x574cf8(0x325)](/<JS BUY PRICE>\s*([\s\S]*)\s*<\/JS BUY PRICE>/i)){const _0x111dc0=String(RegExp['$1']);window[_0x574cf8(0x448)]=_0x4f2943,window['item']=_0x33f7ed;try{eval(_0x111dc0);}catch(_0x31e5b9){if($gameTemp[_0x574cf8(0x2eb)]())console['log'](_0x31e5b9);}_0x4f2943=window[_0x574cf8(0x448)],window[_0x574cf8(0x448)]=undefined,window[_0x574cf8(0x42c)]=undefined;}_0x4f2943=VisuMZ[_0x574cf8(0x37f)][_0x574cf8(0x4e9)][_0x574cf8(0x486)]['BuyPriceJS'][_0x574cf8(0x60d)](this,_0x33f7ed,_0x4f2943);if(isNaN(_0x4f2943))_0x4f2943=0x0;return Math['floor'](_0x4f2943);},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x36b)]=Window_ShopBuy[_0x4855d9(0x3d0)][_0x4855d9(0x421)],Window_ShopBuy['prototype'][_0x4855d9(0x421)]=function(_0x58e8ef){const _0x539c5b=_0x4855d9,_0x4da7bc=VisuMZ[_0x539c5b(0x37f)][_0x539c5b(0x36b)][_0x539c5b(0x60d)](this,_0x58e8ef);return _0x4da7bc&&!this[_0x539c5b(0x41e)](_0x4da7bc)?null:_0x4da7bc;},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x20e)]={'ShowAllSwitches':/<SHOW SHOP (?:ALL |)SWITCH(?:|ES):[ ](.*)>/i,'ShowAnySwitches':/<SHOW SHOP ANY SWITCH(?:|ES):[ ](.*)>/i,'HideAllSwitches':/<HIDE SHOP (?:ALL |)SWITCH(?:|ES):[ ](.*)>/i,'HideAnySwitches':/<HIDE SHOP ANY SWITCH(?:|ES):[ ](.*)>/i,'BuyTurnSwitchOn':/<BUY TURN ON SWITCH(?:|ES):[ ](.*)>/i,'BuyTurnSwitchOff':/<BUY TURN OFF SWITCH(?:|ES):[ ](.*)>/i,'SellTurnSwitchOn':/<SELL TURN ON SWITCH(?:|ES):[ ](.*)>/i,'SellTurnSwitchOff':/<SELL TURN OFF SWITCH(?:|ES):[ ](.*)>/i},Window_ShopBuy[_0x4855d9(0x3d0)][_0x4855d9(0x41e)]=function(_0x6b95bb){const _0x5e6d70=_0x4855d9;if(!_0x6b95bb)return![];const _0x359d79=VisuMZ[_0x5e6d70(0x37f)][_0x5e6d70(0x20e)],_0x3afd59=_0x6b95bb?_0x6b95bb[_0x5e6d70(0x37a)]||'':'';if(_0x3afd59[_0x5e6d70(0x325)](_0x359d79[_0x5e6d70(0x46d)])){const _0x223017=String(RegExp['$1'])[_0x5e6d70(0x4fc)](',')['map'](_0x258ec4=>Number(_0x258ec4));if(_0x223017[_0x5e6d70(0x41d)](_0x21bb4e=>!$gameSwitches[_0x5e6d70(0x5d7)](_0x21bb4e)))return![];}if(_0x3afd59[_0x5e6d70(0x325)](_0x359d79[_0x5e6d70(0x422)])){const _0x485534=String(RegExp['$1'])[_0x5e6d70(0x4fc)](',')['map'](_0xad30d1=>Number(_0xad30d1));if(_0x485534['every'](_0x1620d6=>!$gameSwitches[_0x5e6d70(0x5d7)](_0x1620d6)))return![];}if(_0x3afd59[_0x5e6d70(0x325)](_0x359d79[_0x5e6d70(0x4bd)])){const _0x9e9c80=String(RegExp['$1'])[_0x5e6d70(0x4fc)](',')['map'](_0x1fbb01=>Number(_0x1fbb01));if(_0x9e9c80['every'](_0x2033da=>$gameSwitches[_0x5e6d70(0x5d7)](_0x2033da)))return![];}if(_0x3afd59[_0x5e6d70(0x325)](_0x359d79[_0x5e6d70(0x31f)])){const _0xa8e889=String(RegExp['$1'])['split'](',')[_0x5e6d70(0x5bd)](_0x57b376=>Number(_0x57b376));if(_0xa8e889[_0x5e6d70(0x41d)](_0x45602a=>$gameSwitches['value'](_0x45602a)))return![];}return!![];},Window_ShopBuy[_0x4855d9(0x3d0)]['drawItem']=function(_0x511d52){const _0x58a668=_0x4855d9;this[_0x58a668(0x35b)]();const _0xdd85f2=this[_0x58a668(0x574)](_0x511d52),_0x1c6587=this[_0x58a668(0x54e)](_0x511d52),_0x2ed1e7=_0x1c6587[_0x58a668(0x428)];this['changePaintOpacity'](this[_0x58a668(0x263)](_0xdd85f2)),this[_0x58a668(0x490)](_0xdd85f2,_0x1c6587['x'],_0x1c6587['y'],_0x2ed1e7),this[_0x58a668(0x56f)](_0xdd85f2,_0x1c6587),this['changePaintOpacity'](!![]);},Window_ShopBuy['prototype'][_0x4855d9(0x56f)]=function(_0x41012f,_0xa935ec){const _0x39bb52=_0x4855d9,_0x386b93=this[_0x39bb52(0x448)](_0x41012f);this[_0x39bb52(0x25d)](_0x386b93,TextManager[_0x39bb52(0x4f8)],_0xa935ec['x'],_0xa935ec['y'],_0xa935ec['width']);},Window_ShopSell[_0x4855d9(0x3d0)][_0x4855d9(0x231)]=function(){const _0x2e43e5=_0x4855d9;return SceneManager[_0x2e43e5(0x3a8)][_0x2e43e5(0x3dd)]()?0x1:0x2;},VisuMZ['ItemsEquipsCore'][_0x4855d9(0x56b)]=Window_ShopSell['prototype'][_0x4855d9(0x263)],Window_ShopSell['prototype'][_0x4855d9(0x263)]=function(_0x319d36){const _0x358161=_0x4855d9;if(!_0x319d36)return![];const _0x3928a4=_0x319d36['note'];if(_0x3928a4[_0x358161(0x325)](/<CANNOT SELL>/i))return![];if(_0x3928a4[_0x358161(0x325)](/<CAN SELL>/i))return!![];if(_0x3928a4[_0x358161(0x325)](/<CANNOT SELL[ ](?:SW|SWITCH|SWITCHES):[ ]*(\d+(?:\s*,\s*\d+)*)>/i)){const _0x137663=JSON['parse']('['+RegExp['$1'][_0x358161(0x325)](/\d+/g)+']');for(const _0x53b24b of _0x137663){if(!$gameSwitches[_0x358161(0x5d7)](_0x53b24b))return![];}}if(_0x3928a4['match'](/<CANNOT SELL ALL[ ](?:SW|SWITCH|SWITCHES):[ ]*(\d+(?:\s*,\s*\d+)*)>/i)){const _0x8872e8=JSON[_0x358161(0x269)]('['+RegExp['$1'][_0x358161(0x325)](/\d+/g)+']');for(const _0x3cb50a of _0x8872e8){if(!$gameSwitches['value'](_0x3cb50a))return![];}}if(_0x3928a4['match'](/<CANNOT SELL ANY[ ](?:SW|SWITCH|SWITCHES):[ ]*(\d+(?:\s*,\s*\d+)*)>/i)){const _0x1b65e6=JSON['parse']('['+RegExp['$1']['match'](/\d+/g)+']');for(const _0x4fc005 of _0x1b65e6){if($gameSwitches[_0x358161(0x5d7)](_0x4fc005))return![];}}return VisuMZ[_0x358161(0x37f)][_0x358161(0x56b)][_0x358161(0x60d)](this,_0x319d36);},Window_ShopStatus[_0x4855d9(0x321)]=VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x4e9)][_0x4855d9(0x1eb)][_0x4855d9(0x4cb)]??0xf0,VisuMZ['ItemsEquipsCore']['Window_ShopStatus_setItem']=Window_ShopStatus[_0x4855d9(0x3d0)]['setItem'],Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x52a)]=function(_0x54deab){const _0x3591c7=_0x4855d9;_0x54deab=DataManager[_0x3591c7(0x509)](_0x54deab),DataManager['isWeapon'](_0x54deab)||DataManager[_0x3591c7(0x400)](_0x54deab)?this['setItemDelay'](_0x54deab):VisuMZ[_0x3591c7(0x37f)][_0x3591c7(0x432)][_0x3591c7(0x60d)](this,_0x54deab);},Window_ShopStatus['prototype'][_0x4855d9(0x2e8)]=function(_0x578387){const _0x1a0580=_0x4855d9;this[_0x1a0580(0x1de)]=_0x578387;const _0x1f4888=Window_ShopStatus[_0x1a0580(0x321)];setTimeout(this[_0x1a0580(0x5e8)][_0x1a0580(0x5cf)](this,_0x578387),_0x1f4888);},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x5e8)]=function(_0x306251){this['_item']===_0x306251&&this['refresh']();},Window_ShopStatus['prototype'][_0x4855d9(0x380)]=function(){return![];},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x3db)]=function(){const _0xe017c8=_0x4855d9;Window_StatusBase[_0xe017c8(0x3d0)][_0xe017c8(0x3db)][_0xe017c8(0x60d)](this);for(const _0x4c43d5 of $gameParty[_0xe017c8(0x28b)]()){ImageManager[_0xe017c8(0x542)](_0x4c43d5['characterName']());}},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x25a)]=function(){const _0x1107a6=_0x4855d9;return VisuMZ['ItemsEquipsCore']['Settings'][_0x1107a6(0x1eb)]['Translucent'];},Window_ShopStatus[_0x4855d9(0x3d0)]['refresh']=function(){const _0x1a7651=_0x4855d9;this['contents'][_0x1a7651(0x5bf)](),this[_0x1a7651(0x581)][_0x1a7651(0x5bf)](),this[_0x1a7651(0x1de)]&&(this[_0x1a7651(0x35b)](),this['changePaintOpacity'](!![]),this['prepareItemCustomData'](),this['isEquipItem']()?this['drawEquipData']():this[_0x1a7651(0x439)](),this[_0x1a7651(0x562)]());},Window_ShopStatus['prototype'][_0x4855d9(0x5ef)]=function(_0x2b382f,_0x5c76a7){const _0x359861=_0x4855d9;if(!this[_0x359861(0x4b6)]()&&!DataManager['isItem'](this[_0x359861(0x1de)]))return;const _0x20c564=this[_0x359861(0x47e)]-this[_0x359861(0x3e1)]()-_0x2b382f,_0x4c2076=this[_0x359861(0x3ef)](_0x359861(0x504));this[_0x359861(0x2ba)](ColorManager[_0x359861(0x3e3)]()),this[_0x359861(0x2e1)](TextManager['possession'],_0x2b382f+this[_0x359861(0x3e1)](),_0x5c76a7,_0x20c564-_0x4c2076),this[_0x359861(0x3ec)](),this[_0x359861(0x2a6)](this[_0x359861(0x1de)],_0x2b382f,_0x5c76a7,_0x20c564);},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x3c0)]=function(_0x493123,_0x5eec8a,_0x1a9e1e,_0x29c1a7,_0x5c8855){const _0x3bd55b=_0x4855d9;if(VisuMZ[_0x3bd55b(0x37f)][_0x3bd55b(0x4e9)]['StatusWindow'][_0x3bd55b(0x3b2)]===![])return;_0x5c8855=Math['max'](_0x5c8855||0x1,0x1);while(_0x5c8855--){_0x29c1a7=_0x29c1a7||this[_0x3bd55b(0x4dc)](),this[_0x3bd55b(0x581)][_0x3bd55b(0x294)]=0xa0;const _0x3b9670=ColorManager[_0x3bd55b(0x507)]();this['contentsBack']['fillRect'](_0x493123+0x1,_0x5eec8a+0x1,_0x1a9e1e-0x2,_0x29c1a7-0x2,_0x3b9670),this[_0x3bd55b(0x581)][_0x3bd55b(0x294)]=0xff;}},ColorManager[_0x4855d9(0x507)]=function(){const _0x276788=_0x4855d9,_0xd336c0=VisuMZ[_0x276788(0x37f)][_0x276788(0x4e9)]['StatusWindow'];let _0x168b45=_0xd336c0['BackRectColor']!==undefined?_0xd336c0[_0x276788(0x1f0)]:0x13;return ColorManager['getColor'](_0x168b45);},Window_ShopStatus['prototype'][_0x4855d9(0x4f1)]=function(){const _0x2cef51=_0x4855d9,_0x40bd02=this[_0x2cef51(0x44c)]();if(_0x40bd02===_0x2cef51(0x235))this[_0x2cef51(0x600)]();else _0x40bd02===_0x2cef51(0x34c)?this['drawEquipDataDouble']():this[_0x2cef51(0x282)]();},Window_ShopStatus[_0x4855d9(0x3d0)]['getEquipDataStyle']=function(){const _0x511648=_0x4855d9;let _0x1a743d=VisuMZ[_0x511648(0x37f)][_0x511648(0x4e9)]['StatusWindow'][_0x511648(0x342)]??'compare';const _0x2aab36=/<STATUS STYLE:[ ](.*)>/i;return this[_0x511648(0x1de)]&&this['_item'][_0x511648(0x37a)]&&this[_0x511648(0x1de)]['note'][_0x511648(0x325)](_0x2aab36)&&(_0x1a743d=String(RegExp['$1'])[_0x511648(0x293)]()[_0x511648(0x626)]()),_0x1a743d;},Window_ShopStatus['prototype'][_0x4855d9(0x600)]=function(){const _0x2c35c2=_0x4855d9;this[_0x2c35c2(0x598)]=null;if(VisuMZ[_0x2c35c2(0x37f)]['Settings']['StatusWindow'][_0x2c35c2(0x23c)]){VisuMZ[_0x2c35c2(0x37f)][_0x2c35c2(0x4e9)]['StatusWindow'][_0x2c35c2(0x23c)]['call'](this);return;}const _0x394685=this[_0x2c35c2(0x4dc)](),_0x3db046=this['gaugeLineHeight']()+0x8;let _0x12ae4c=0x0,_0x306bde=0x0,_0x1b7fe5=this[_0x2c35c2(0x47e)],_0x26cd59=this[_0x2c35c2(0x3d2)],_0xf6de35=Math[_0x2c35c2(0x4e7)](_0x1b7fe5/0x2),_0x19f773=_0x12ae4c+_0x1b7fe5-_0xf6de35;this[_0x2c35c2(0x490)](this['_item'],_0x12ae4c+this[_0x2c35c2(0x3e1)](),_0x306bde,_0x1b7fe5-this['itemPadding']()*0x2),this[_0x2c35c2(0x3c0)](_0x12ae4c,_0x306bde,_0x1b7fe5),_0x306bde+=_0x394685;if(this[_0x2c35c2(0x539)](_0x12ae4c,_0x306bde,_0xf6de35))_0x306bde+=0x0;if(this[_0x2c35c2(0x31e)](_0x19f773,_0x306bde,_0xf6de35))_0x306bde+=_0x394685;const _0x217432=this[_0x2c35c2(0x484)](),_0x4ed5e1=_0x306bde;_0x306bde=_0x26cd59-_0x217432[_0x2c35c2(0x523)]*_0x3db046-0x4;let _0x46b042=_0x12ae4c,_0x5f27df=0x0,_0x18601b=_0x306bde;for(const _0x4f4557 of _0x217432){_0x5f27df=Math[_0x2c35c2(0x627)](this[_0x2c35c2(0x3d9)](_0x4f4557,_0x12ae4c+0x4,_0x306bde+0x4,_0x1b7fe5),_0x5f27df),_0x306bde+=_0x3db046;}const _0x3fbd23=$gameParty[_0x2c35c2(0x33a)](),_0x3967c7=Math[_0x2c35c2(0x4e7)]((_0x1b7fe5-_0x5f27df)/_0x3fbd23);_0x5f27df=_0x1b7fe5-_0x3967c7*_0x3fbd23;for(const _0x3b76d8 of $gameParty['battleMembers']()){const _0x3f3035=$gameParty[_0x2c35c2(0x59d)]()[_0x2c35c2(0x3d8)](_0x3b76d8),_0xabeb15=_0x46b042+_0x5f27df+_0x3f3035*_0x3967c7;this[_0x2c35c2(0x372)](_0x3b76d8[_0x2c35c2(0x446)](this[_0x2c35c2(0x1de)])),this[_0x2c35c2(0x4b4)](_0x3b76d8,_0xabeb15+_0x3967c7/0x2,_0x18601b);let _0x3cc72b=_0x18601b;for(const _0x1e2332 of _0x217432){const _0x596e86=_0x3cc72b-(_0x394685-_0x3db046)/0x2;this[_0x2c35c2(0x5d2)](_0x3b76d8,_0x1e2332,_0xabeb15,_0x596e86,_0x3967c7),_0x3cc72b+=_0x3db046;}}this[_0x2c35c2(0x3c0)](_0x46b042,_0x4ed5e1,_0x5f27df,_0x18601b-_0x4ed5e1);for(let _0x51d60e=0x0;_0x51d60e<_0x3fbd23;_0x51d60e++){const _0xde1209=_0x46b042+_0x5f27df+_0x51d60e*_0x3967c7;this[_0x2c35c2(0x3c0)](_0xde1209,_0x4ed5e1,_0x3967c7,_0x18601b-_0x4ed5e1);}for(const _0x34e3e0 of _0x217432){this[_0x2c35c2(0x3c0)](_0x46b042,_0x18601b,_0x5f27df,_0x3db046);for(let _0x45f090=0x0;_0x45f090<_0x3fbd23;_0x45f090++){const _0x4966eb=_0x46b042+_0x5f27df+_0x45f090*_0x3967c7;this[_0x2c35c2(0x3c0)](_0x4966eb,_0x18601b,_0x3967c7,_0x3db046);}_0x18601b+=_0x3db046;}},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x282)]=function(){const _0x5255fd=_0x4855d9;this['_tempActor']=null;if(VisuMZ['ItemsEquipsCore'][_0x5255fd(0x4e9)]['StatusWindow'][_0x5255fd(0x46b)]){VisuMZ[_0x5255fd(0x37f)][_0x5255fd(0x4e9)][_0x5255fd(0x1eb)][_0x5255fd(0x46b)][_0x5255fd(0x60d)](this);return;}const _0x5302a2=this[_0x5255fd(0x4dc)]();let _0x4a997b=0x0,_0xa97830=0x0,_0x5d58b9=this[_0x5255fd(0x47e)],_0x2df34=this[_0x5255fd(0x3d2)],_0x138d37=Math[_0x5255fd(0x4e7)](_0x5d58b9/0x2),_0x32942c=_0x4a997b+_0x5d58b9-_0x138d37;this[_0x5255fd(0x490)](this[_0x5255fd(0x1de)],_0x4a997b+this['itemPadding'](),_0xa97830,_0x5d58b9-this['itemPadding']()*0x2),this[_0x5255fd(0x3c0)](_0x4a997b,_0xa97830,_0x5d58b9),_0xa97830+=_0x5302a2;if(this['drawItemEquipType'](_0x4a997b,_0xa97830,_0x138d37))_0xa97830+=0x0;if(this['drawItemQuantity'](_0x32942c,_0xa97830,_0x138d37))_0xa97830+=_0x5302a2;if(this[_0x5255fd(0x4b9)](_0x4a997b,_0xa97830,_0x5d58b9))_0xa97830+=_0x5302a2;const _0x532230=this[_0x5255fd(0x484)]();for(const _0x72d45a of _0x532230){if(this[_0x5255fd(0x3c3)](_0x72d45a))continue;this[_0x5255fd(0x2e0)](_0x72d45a,_0x4a997b,_0xa97830,_0x5d58b9),_0xa97830+=_0x5302a2;}_0xa97830=this[_0x5255fd(0x2a0)](_0x4a997b,_0xa97830,_0x5d58b9),this[_0x5255fd(0x3c0)](_0x4a997b,_0xa97830,_0x5d58b9,_0x2df34-_0xa97830);},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x38f)]=function(){const _0x522c10=_0x4855d9;this[_0x522c10(0x598)]=null;if(VisuMZ[_0x522c10(0x37f)]['Settings'][_0x522c10(0x1eb)][_0x522c10(0x211)]){VisuMZ[_0x522c10(0x37f)][_0x522c10(0x4e9)][_0x522c10(0x1eb)][_0x522c10(0x211)]['call'](this);return;}const _0x30fb68=this[_0x522c10(0x4dc)]();let _0x360f3d=0x0,_0x469778=0x0,_0x563cb2=this['innerWidth'],_0x27463b=this[_0x522c10(0x3d2)],_0x4d86e5=Math['floor'](_0x563cb2/0x2),_0x2ab1f8=_0x360f3d+_0x563cb2-_0x4d86e5;this[_0x522c10(0x490)](this[_0x522c10(0x1de)],_0x360f3d+this[_0x522c10(0x3e1)](),_0x469778,_0x563cb2-this['itemPadding']()*0x2),this[_0x522c10(0x3c0)](_0x360f3d,_0x469778,_0x563cb2),_0x469778+=_0x30fb68;if(this[_0x522c10(0x539)](_0x360f3d,_0x469778,_0x4d86e5))_0x469778+=0x0;if(this['drawItemQuantity'](_0x2ab1f8,_0x469778,_0x4d86e5))_0x469778+=_0x30fb68;if(this['drawItemEquipSubType'](_0x360f3d,_0x469778,_0x563cb2))_0x469778+=_0x30fb68;const _0x2eb76b=this[_0x522c10(0x484)]();for(const _0x12601d of _0x2eb76b){if(this[_0x522c10(0x3c3)](_0x12601d))continue;this[_0x522c10(0x2e0)](_0x12601d,_0x360f3d,_0x469778,_0x4d86e5),_0x360f3d===_0x4d86e5?(_0x469778+=_0x30fb68,_0x360f3d=0x0):_0x360f3d=_0x4d86e5;}_0x360f3d===_0x4d86e5&&(this[_0x522c10(0x3c0)](_0x4d86e5,_0x469778,_0x4d86e5,_0x30fb68),_0x469778+=_0x30fb68,_0x360f3d=0x0),_0x469778=this['drawItemCustomEntries'](_0x360f3d,_0x469778,_0x563cb2),this[_0x522c10(0x3c0)](_0x360f3d,_0x469778,_0x563cb2,_0x27463b-_0x469778);},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x539)]=function(_0xc2bf64,_0x4a1512,_0xeda73){const _0x12c4ee=_0x4855d9;if(!this[_0x12c4ee(0x4b6)]())return![];const _0x539ad2=$dataSystem[_0x12c4ee(0x346)][this[_0x12c4ee(0x1de)][_0x12c4ee(0x30c)]];return this['drawItemKeyData'](_0x539ad2,_0xc2bf64,_0x4a1512,_0xeda73,!![]),this[_0x12c4ee(0x3c0)](_0xc2bf64,_0x4a1512,_0xeda73),this['resetFontSettings'](),!![];},Window_ShopStatus['prototype'][_0x4855d9(0x4b9)]=function(_0x378a9b,_0x33eff7,_0x5d5967){const _0x46b2c0=_0x4855d9;if(!this[_0x46b2c0(0x4b6)]())return![];let _0x1681c7='',_0x565793='';const _0x2d3e66=VisuMZ[_0x46b2c0(0x37f)][_0x46b2c0(0x4e9)][_0x46b2c0(0x1eb)];return DataManager[_0x46b2c0(0x405)](this['_item'])?(_0x1681c7=_0x2d3e66[_0x46b2c0(0x1e2)]??_0x46b2c0(0x5d8),_0x565793=$dataSystem[_0x46b2c0(0x50c)][this[_0x46b2c0(0x1de)][_0x46b2c0(0x2c9)]]||_0x2d3e66[_0x46b2c0(0x3a3)]||'-'):(_0x1681c7=_0x2d3e66[_0x46b2c0(0x475)]??_0x46b2c0(0x256),_0x565793=$dataSystem['armorTypes'][this['_item']['atypeId']]||_0x2d3e66[_0x46b2c0(0x3a3)]||'-'),this[_0x46b2c0(0x2fe)](_0x1681c7,_0x378a9b,_0x33eff7,_0x5d5967,!![]),this[_0x46b2c0(0x2fe)](_0x565793,_0x378a9b,_0x33eff7,_0x5d5967,![],_0x46b2c0(0x4d8)),this[_0x46b2c0(0x3c0)](_0x378a9b,_0x33eff7,_0x5d5967),this[_0x46b2c0(0x35b)](),!![];},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x611)]=function(){const _0x33c983=_0x4855d9,_0x10969a=VisuMZ[_0x33c983(0x37f)][_0x33c983(0x4e9)][_0x33c983(0x323)][_0x33c983(0x268)];return _0x10969a[_0x33c983(0x4b0)]($gameParty[_0x33c983(0x450)](this[_0x33c983(0x1de)]));},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x484)]=function(){const _0x82397b=_0x4855d9;let _0x270442=[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7];if(Imported['VisuMZ_0_CoreEngine']){_0x270442=VisuMZ['CoreEngine'][_0x82397b(0x4e9)][_0x82397b(0x3b8)]['ExtDisplayedParams'];if(this[_0x82397b(0x49d)]())return this[_0x82397b(0x1ed)]();const _0x2ee63b=VisuMZ[_0x82397b(0x37f)][_0x82397b(0x4e9)][_0x82397b(0x1eb)];if(this['getEquipDataStyle']()===_0x82397b(0x27a)){if(DataManager[_0x82397b(0x405)](this[_0x82397b(0x1de)]))_0x270442=_0x270442[_0x82397b(0x531)](_0x2ee63b['ClassicWeaponParameters']||[]);if(DataManager[_0x82397b(0x400)](this[_0x82397b(0x1de)]))_0x270442=_0x270442[_0x82397b(0x531)](_0x2ee63b['ClassicArmorParameters']||[]);}else{if(this[_0x82397b(0x44c)]()===_0x82397b(0x34c)){if(DataManager[_0x82397b(0x405)](this[_0x82397b(0x1de)]))_0x270442=_0x270442[_0x82397b(0x531)](_0x2ee63b[_0x82397b(0x3fa)]||[]);if(DataManager[_0x82397b(0x400)](this[_0x82397b(0x1de)]))_0x270442=_0x270442[_0x82397b(0x531)](_0x2ee63b[_0x82397b(0x2d4)]||[]);}}}return _0x270442=_0x270442[_0x82397b(0x5bd)](_0x45b486=>typeof _0x45b486===_0x82397b(0x1ff)?_0x45b486:_0x45b486[_0x82397b(0x259)]()[_0x82397b(0x626)]()),_0x270442;},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x2d2)]=function(){const _0x565a2a=_0x4855d9;return VisuMZ[_0x565a2a(0x37f)][_0x565a2a(0x4e9)]['StatusWindow'][_0x565a2a(0x615)];},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x3d9)]=function(_0xaff27,_0x21e357,_0x29064a,_0x1b1b6a){const _0x16b30a=_0x4855d9;this[_0x16b30a(0x35b)](),this[_0x16b30a(0x45e)][_0x16b30a(0x373)]=this[_0x16b30a(0x2d2)]();let _0x375dce=this[_0x16b30a(0x3ef)](TextManager[_0x16b30a(0x370)](_0xaff27))+0x4+_0x21e357;return Imported[_0x16b30a(0x20f)]?(this['drawParamText'](_0x21e357,_0x29064a,_0x1b1b6a,_0xaff27,!![]),VisuMZ[_0x16b30a(0x5e1)][_0x16b30a(0x4e9)][_0x16b30a(0x3b8)][_0x16b30a(0x2f7)]&&(_0x375dce+=ImageManager[_0x16b30a(0x207)]+0x4)):(this[_0x16b30a(0x2ba)](ColorManager['systemColor']()),this[_0x16b30a(0x2e1)](TextManager[_0x16b30a(0x370)](_0xaff27),_0x21e357,_0x29064a,_0x1b1b6a)),this[_0x16b30a(0x35b)](),_0x375dce;},Window_ShopStatus[_0x4855d9(0x3d0)]['drawActorParamDifference']=function(_0x106948,_0xfb73eb,_0xe31adc,_0x24e2fe,_0xdb49f4){const _0x354f98=_0x4855d9;_0xe31adc+=this[_0x354f98(0x3e1)](),_0xdb49f4-=this[_0x354f98(0x3e1)]()*0x2;const _0xe22881=VisuMZ['ItemsEquipsCore'][_0x354f98(0x4e9)][_0x354f98(0x1eb)];this[_0x354f98(0x45e)][_0x354f98(0x373)]=_0xe22881[_0x354f98(0x615)],this[_0x354f98(0x372)](_0x106948['canEquip'](this[_0x354f98(0x1de)]));if(_0x106948['isEquipped'](this['_item'])&&!_0x106948[_0x354f98(0x247)](this[_0x354f98(0x1de)])){const _0x1039be=_0xe22881[_0x354f98(0x536)];this['drawText'](_0x1039be,_0xe31adc,_0x24e2fe,_0xdb49f4,_0x354f98(0x589));}else{if(_0x106948[_0x354f98(0x446)](this[_0x354f98(0x1de)])){const _0x2e3696=this['createTempActorEquips'](_0x106948);let _0x556a24=0x0,_0x1fceda=0x0,_0x21025c=0x0;Imported['VisuMZ_0_CoreEngine']?(_0x556a24=_0x2e3696[_0x354f98(0x36e)](_0xfb73eb),_0x1fceda=_0x556a24-_0x106948[_0x354f98(0x36e)](_0xfb73eb),this[_0x354f98(0x2ba)](ColorManager[_0x354f98(0x532)](_0x1fceda)),_0x21025c=(_0x1fceda>=0x0?'+':'')+VisuMZ['ConvertNumberToString'](_0x1fceda,0x0,_0xfb73eb)):(_0x556a24=_0x2e3696[_0x354f98(0x370)](_0xfb73eb),_0x1fceda=_0x556a24-_0x106948['param'](_0xfb73eb),this['changeTextColor'](ColorManager[_0x354f98(0x532)](_0x1fceda)),_0x21025c=(_0x1fceda>=0x0?'+':'')+_0x1fceda),_0x21025c==='+0'&&(_0x21025c=_0xe22881[_0x354f98(0x25b)]),this['drawText'](_0x21025c,_0xe31adc,_0x24e2fe,_0xdb49f4,'center');}else{const _0x13a26a=_0xe22881[_0x354f98(0x21e)];this[_0x354f98(0x2e1)](_0x13a26a,_0xe31adc,_0x24e2fe,_0xdb49f4,_0x354f98(0x589));}}this[_0x354f98(0x35b)](),this['changePaintOpacity'](!![]);},Window_ShopStatus[_0x4855d9(0x3d0)]['createTempActorEquips']=function(_0x473f61){const _0x200812=_0x4855d9;if(this[_0x200812(0x26d)](_0x473f61)){const _0x588ea5=JsonEx[_0x200812(0x4f4)](_0x473f61);_0x588ea5[_0x200812(0x598)]=!![];const _0x2681bc=_0x588ea5['getEmptyEquipSlotOfSameEtype'](this[_0x200812(0x1de)]);_0x2681bc>=0x0&&_0x588ea5['forceChangeEquip'](_0x2681bc,this[_0x200812(0x1de)]),this[_0x200812(0x598)]=_0x588ea5;}return this['_tempActor'];},Window_ShopStatus[_0x4855d9(0x3d0)]['needsNewTempActor']=function(_0x29fc84){const _0x48a25e=_0x4855d9;if(!this[_0x48a25e(0x598)])return!![];return this[_0x48a25e(0x598)][_0x48a25e(0x5c2)]()!==_0x29fc84[_0x48a25e(0x5c2)]();},Game_Actor[_0x4855d9(0x3d0)][_0x4855d9(0x247)]=function(_0x26b4bc){const _0x2b91a2=_0x4855d9;if(!_0x26b4bc)return![];const _0x55810e=_0x26b4bc['etypeId'],_0x281b15=this[_0x2b91a2(0x61a)]();for(let _0x12849a=0x0;_0x12849a<_0x281b15[_0x2b91a2(0x523)];_0x12849a++){const _0x1ccf23=_0x281b15[_0x12849a];if(_0x1ccf23!==_0x55810e)continue;if(!this['equips']()[_0x12849a])return!![];}return![];},Game_Actor[_0x4855d9(0x3d0)][_0x4855d9(0x587)]=function(_0x5c31f6){const _0x5685b8=_0x4855d9;if(!_0x5c31f6)return-0x1;const _0x2937d2=_0x5c31f6[_0x5685b8(0x30c)],_0x193a49=this[_0x5685b8(0x61a)]();let _0x491be6=-0x1;for(let _0x2ecf22=0x0;_0x2ecf22<_0x193a49[_0x5685b8(0x523)];_0x2ecf22++){const _0x32341f=_0x193a49[_0x2ecf22];if(_0x32341f!==_0x2937d2)continue;if(!this[_0x5685b8(0x483)]()[_0x2ecf22])return _0x2ecf22;if(_0x491be6<0x0)_0x491be6=_0x2ecf22;}return _0x491be6;},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x2e0)]=function(_0x44e977,_0x2f8a91,_0x644285,_0xe13f58){const _0x3748c0=_0x4855d9,_0x479587=TextManager[_0x3748c0(0x370)](_0x44e977);this[_0x3748c0(0x2fe)](_0x479587,_0x2f8a91,_0x644285,_0xe13f58,!![]);let _0x4c82ee='+0';Imported[_0x3748c0(0x20f)]?_0x4c82ee=this[_0x3748c0(0x267)](_0x44e977):_0x4c82ee=this[_0x3748c0(0x292)](_0x44e977),this[_0x3748c0(0x2fe)](_0x4c82ee,_0x2f8a91,_0x644285,_0xe13f58,![],_0x3748c0(0x4d8)),this[_0x3748c0(0x3c0)](_0x2f8a91,_0x644285,_0xe13f58);},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x3c3)]=function(_0x58ab50){const _0x27b041=_0x4855d9;return Imported[_0x27b041(0x20f)]?!!VisuMZ['CoreEngine'][_0x27b041(0x519)][_0x58ab50]:![];},Window_ShopStatus[_0x4855d9(0x3d0)]['getParamValueClassicCore']=function(_0x511236){const _0x11f086=_0x4855d9;if(this[_0x11f086(0x4cd)][_0x511236])return this[_0x11f086(0x4cd)][_0x511236];const _0x3d34bc=['MAXHP','MAXMP',_0x11f086(0x33e),_0x11f086(0x44d),_0x11f086(0x23d),_0x11f086(0x5d3),_0x11f086(0x407),_0x11f086(0x3aa)],_0x4adf65=[_0x11f086(0x21b),_0x11f086(0x3c8),_0x11f086(0x5ca),'CEV','MEV',_0x11f086(0x3c5),_0x11f086(0x551),_0x11f086(0x51b),_0x11f086(0x584),_0x11f086(0x5ff)],_0x5080f0=[_0x11f086(0x464),_0x11f086(0x57a),_0x11f086(0x5ba),'PHA',_0x11f086(0x5fb),_0x11f086(0x5e5),'PDR',_0x11f086(0x409),_0x11f086(0x5a3),_0x11f086(0x26b)];if(_0x3d34bc[_0x11f086(0x5a2)](_0x511236)){const _0x53e518=_0x3d34bc[_0x11f086(0x3d8)](_0x511236),_0x348aa8=this[_0x11f086(0x1de)][_0x11f086(0x4aa)][_0x53e518]||0x0;return this[_0x11f086(0x2ba)](ColorManager[_0x11f086(0x532)](_0x348aa8)),(_0x348aa8>=0x0?'+':'')+String(_0x348aa8);}else{if(_0x4adf65['includes'](_0x511236)){const _0x45c72e=_0x4adf65[_0x11f086(0x3d8)](_0x511236);let _0x35967b=0x0;for(const _0x3955e3 of this[_0x11f086(0x1de)][_0x11f086(0x1fb)]){if(_0x3955e3[_0x11f086(0x5ec)]!==0x16)continue;_0x3955e3[_0x11f086(0x4fe)]===_0x45c72e&&(_0x35967b+=_0x3955e3[_0x11f086(0x5d7)]||0x0);}return this[_0x11f086(0x2ba)](ColorManager[_0x11f086(0x532)](_0x35967b)),_0x35967b*=0x64,(_0x35967b>=0x0?'+':'')+String(_0x35967b)+'%';}else{if(_0x5080f0[_0x11f086(0x5a2)](_0x511236)){const _0xc8feb8=_0x5080f0[_0x11f086(0x3d8)](_0x511236);let _0x5eb5bb=0x1;for(const _0x104eab of this[_0x11f086(0x1de)]['traits']){if(_0x104eab[_0x11f086(0x5ec)]!==0x17)continue;_0x104eab[_0x11f086(0x4fe)]===_0xc8feb8&&(_0x5eb5bb*=_0x104eab[_0x11f086(0x5d7)]||0x0);}let _0x1dd730=0x1;if(['TGR',_0x11f086(0x5fb),'PDR',_0x11f086(0x409),_0x11f086(0x5a3)]['includes'](_0x511236))_0x1dd730=-0x1;return this[_0x11f086(0x2ba)](ColorManager[_0x11f086(0x532)]((_0x5eb5bb-0x1)*_0x1dd730)),_0x5eb5bb*=0x64,String(_0x5eb5bb)+'%';}}}return'';},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x292)]=function(_0x57d8c1){const _0x542ba9=_0x4855d9,_0x3f3f7d=[_0x542ba9(0x381),_0x542ba9(0x476),_0x542ba9(0x33e),_0x542ba9(0x44d),_0x542ba9(0x23d),_0x542ba9(0x5d3),_0x542ba9(0x407),_0x542ba9(0x3aa)],_0x589e6e=_0x3f3f7d[_0x57d8c1]||'n/a';if(this['_customItemInfo'][_0x589e6e])return this['_customItemInfo'][_0x589e6e];const _0x416b6e=Number(this[_0x542ba9(0x1de)][_0x542ba9(0x4aa)][_0x57d8c1]||0x0);return this['changeTextColor'](ColorManager[_0x542ba9(0x532)](_0x416b6e)),(_0x416b6e>=0x0?'+':'')+String(_0x416b6e);},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x49d)]=function(){const _0x2a2b09=_0x4855d9,_0x320c98=/<CUSTOM STATUS PARAM(?:|S|ETERS):[ ](.*)>/i;return this[_0x2a2b09(0x1de)]&&this['_item'][_0x2a2b09(0x37a)]&&this['_item'][_0x2a2b09(0x37a)]['match'](_0x320c98);},Window_ShopStatus[_0x4855d9(0x3d0)]['customEquipParams']=function(){const _0x546d48=_0x4855d9,_0x2b25ed=/<CUSTOM STATUS PARAM(?:|S|ETERS):[ ](.*)>/i;this[_0x546d48(0x1de)]['note'][_0x546d48(0x325)](_0x2b25ed);const _0x4adaaa=String(RegExp['$1'])['split'](',')['map'](_0x383bbc=>_0x383bbc['toUpperCase']()[_0x546d48(0x626)]()),_0x23e303=[_0x546d48(0x381),_0x546d48(0x476),_0x546d48(0x33e),_0x546d48(0x44d),'MAT','MDF',_0x546d48(0x407),_0x546d48(0x3aa)],_0x4f578e=['HIT','EVA','CRI',_0x546d48(0x2e6),_0x546d48(0x488),'MRF',_0x546d48(0x551),'HRG',_0x546d48(0x584),_0x546d48(0x5ff)],_0x5dc44b=[_0x546d48(0x464),_0x546d48(0x57a),_0x546d48(0x5ba),_0x546d48(0x55a),_0x546d48(0x5fb),_0x546d48(0x5e5),_0x546d48(0x628),'MDR',_0x546d48(0x5a3),_0x546d48(0x26b)];let _0x561d85=[];for(const _0x3d5385 of _0x4adaaa){if(_0x23e303['includes'](_0x3d5385))_0x561d85[_0x546d48(0x505)](_0x3d5385);if(_0x4f578e[_0x546d48(0x5a2)](_0x3d5385))_0x561d85['push'](_0x3d5385);if(_0x5dc44b['includes'](_0x3d5385))_0x561d85[_0x546d48(0x505)](_0x3d5385);}return _0x561d85;},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x439)]=function(){const _0x2fea9a=_0x4855d9;VisuMZ[_0x2fea9a(0x37f)][_0x2fea9a(0x4e9)][_0x2fea9a(0x1eb)][_0x2fea9a(0x45f)][_0x2fea9a(0x60d)](this);},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x490)]=function(_0x54cc48,_0x4ac59b,_0x17d630,_0x4b39e5){const _0x443774=_0x4855d9,_0x12b50b=DataManager[_0x443774(0x28a)](_0x54cc48,_0x4ac59b,_0x17d630,_0x4b39e5)&&Imported['VisuMZ_1_SkillsStatesCore'],_0x282f15=_0x54cc48?_0x54cc48['name']:'';if(_0x12b50b)Window_SkillList['prototype']['alterSkillName']['call'](this,_0x54cc48);Window_Base['prototype'][_0x443774(0x490)]['call'](this,_0x54cc48,_0x4ac59b,_0x17d630,_0x4b39e5);if(_0x12b50b)_0x54cc48[_0x443774(0x2ea)]=_0x282f15;},Window_ShopStatus[_0x4855d9(0x3d0)]['prepareItemCustomData']=function(){const _0x5ad741=_0x4855d9;this[_0x5ad741(0x4cd)]={};if(!this['_item'])return;const _0x2785d6=this['_item'][_0x5ad741(0x37a)];if(_0x2785d6[_0x5ad741(0x325)](/<STATUS INFO>\s*([\s\S]*)\s*<\/STATUS INFO>/i)){const _0x530351=String(RegExp['$1'])['split'](/[\r\n]+/);for(const _0x4a4c3a of _0x530351){if(_0x4a4c3a['match'](/(.*):[ ](.*)/i)){const _0x3e4013=String(RegExp['$1'])['toUpperCase']()[_0x5ad741(0x626)](),_0x3cd0da=String(RegExp['$2'])[_0x5ad741(0x626)]();this[_0x5ad741(0x4cd)][_0x3e4013]=_0x3cd0da;}}}},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x218)]=function(){const _0x1b0a98=_0x4855d9;return Math[_0x1b0a98(0x627)](0x1,$gameSystem[_0x1b0a98(0x2a2)]()-0x4);},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x35b)]=function(){const _0x44d51e=_0x4855d9;Window_StatusBase[_0x44d51e(0x3d0)][_0x44d51e(0x35b)][_0x44d51e(0x60d)](this),this['contents'][_0x44d51e(0x373)]=this[_0x44d51e(0x3ed)]||this[_0x44d51e(0x45e)][_0x44d51e(0x373)],this[_0x44d51e(0x45e)][_0x44d51e(0x60f)]=this['_resetFontColor']||this[_0x44d51e(0x45e)][_0x44d51e(0x60f)];},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x54b)]=function(){return this['contents']['fontSize']/$gameSystem['mainFontSize']();},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x347)]=function(_0x538167,_0x55737b,_0x218a8d){const _0x5b7790=_0x4855d9,_0x1e20bf=ImageManager['loadSystem'](_0x5b7790(0x5ac)),_0x512204=ImageManager['iconWidth'],_0x4c9868=ImageManager[_0x5b7790(0x449)],_0x2441f6=_0x538167%0x10*_0x512204,_0x26a96f=Math[_0x5b7790(0x4e7)](_0x538167/0x10)*_0x4c9868,_0x52efc1=Math[_0x5b7790(0x31d)](_0x512204*this[_0x5b7790(0x54b)]()),_0x2ff9ea=Math['ceil'](_0x4c9868*this[_0x5b7790(0x54b)]());this[_0x5b7790(0x45e)][_0x5b7790(0x43c)](_0x1e20bf,_0x2441f6,_0x26a96f,_0x512204,_0x4c9868,_0x55737b,_0x218a8d,_0x52efc1,_0x2ff9ea);},Window_ShopStatus['prototype']['processDrawIcon']=function(_0x3c3a60,_0x50060a){const _0x56a587=_0x4855d9,_0x45d09e=ImageManager['standardIconWidth']||0x20,_0x4b11da=ImageManager['standardIconHeight']||0x20;if(_0x50060a['drawing']){const _0x5c427a=_0x45d09e-ImageManager[_0x56a587(0x207)],_0x551e73=_0x4b11da-ImageManager['iconHeight'];let _0x541a7c=0x2,_0x434c73=0x2;this[_0x56a587(0x4dc)]()!==0x24&&(_0x434c73=Math[_0x56a587(0x4e7)]((this[_0x56a587(0x4dc)]()-_0x4b11da)/0x2));const _0x2a5907=_0x50060a['x']+Math['ceil'](Math[_0x56a587(0x4e7)](_0x5c427a/0x2)*this[_0x56a587(0x54b)]())+_0x541a7c,_0x27f217=_0x50060a['y']+Math['ceil'](Math[_0x56a587(0x4e7)](_0x551e73/0x2)*this[_0x56a587(0x54b)]())+_0x434c73;this[_0x56a587(0x347)](_0x3c3a60,_0x2a5907,_0x27f217);}_0x50060a['x']+=Math[_0x56a587(0x31d)](_0x45d09e*this[_0x56a587(0x54b)]()),_0x50060a['x']+=Math[_0x56a587(0x31d)](0x4*this[_0x56a587(0x54b)]());},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x2fe)]=function(_0x39b9c0,_0x172382,_0x17faca,_0x11070f,_0x3c9f64,_0x5db089){const _0x4f3a50=_0x4855d9;_0x39b9c0=_0x39b9c0||'',_0x5db089=_0x5db089||_0x4f3a50(0x37b),this['_resetFontSize']=this[_0x4f3a50(0x218)](),this[_0x4f3a50(0x2e7)]=_0x3c9f64?ColorManager[_0x4f3a50(0x3e3)]():this[_0x4f3a50(0x45e)][_0x4f3a50(0x60f)],_0x172382+=this['itemPadding'](),_0x11070f-=this[_0x4f3a50(0x3e1)]()*0x2;const _0x486b9c=this['textSizeEx'](_0x39b9c0);if(_0x5db089==='center')_0x172382=_0x172382+Math[_0x4f3a50(0x4e7)]((_0x11070f-_0x486b9c[_0x4f3a50(0x428)])/0x2);else _0x5db089===_0x4f3a50(0x4d8)&&(_0x172382=_0x172382+_0x11070f-_0x486b9c['width']);_0x17faca+=(this[_0x4f3a50(0x4dc)]()-_0x486b9c['height'])/0x2,this[_0x4f3a50(0x275)](_0x39b9c0,_0x172382,_0x17faca,_0x11070f),this[_0x4f3a50(0x3ed)]=undefined,this[_0x4f3a50(0x2e7)]=undefined,this['resetFontSettings']();},Window_ShopStatus[_0x4855d9(0x3d0)]['drawItemConsumable']=function(_0x5c0a0a,_0x2533ce,_0x5b75af){const _0x589ec8=_0x4855d9;if(!DataManager['isItem'](this[_0x589ec8(0x1de)]))return![];const _0x152204=this[_0x589ec8(0x5a7)]();this['drawItemKeyData'](_0x152204,_0x5c0a0a,_0x2533ce,_0x5b75af,!![]);const _0x1bb6bc=this[_0x589ec8(0x579)]();return this[_0x589ec8(0x2fe)](_0x1bb6bc,_0x5c0a0a,_0x2533ce,_0x5b75af,![],_0x589ec8(0x4d8)),this[_0x589ec8(0x3c0)](_0x5c0a0a,_0x2533ce,_0x5b75af),this[_0x589ec8(0x35b)](),!![];},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x5a7)]=function(){const _0x4aa657=_0x4855d9;return VisuMZ[_0x4aa657(0x37f)][_0x4aa657(0x4e9)][_0x4aa657(0x1eb)][_0x4aa657(0x37c)];},Window_ShopStatus['prototype'][_0x4855d9(0x579)]=function(){const _0x460b59=_0x4855d9,_0x100a59=_0x460b59(0x3a7);if(this['_customItemInfo'][_0x100a59])return this['_customItemInfo'][_0x100a59];return this[_0x460b59(0x5ab)]()?VisuMZ[_0x460b59(0x37f)]['Settings'][_0x460b59(0x1eb)][_0x460b59(0x552)]:VisuMZ[_0x460b59(0x37f)][_0x460b59(0x4e9)]['StatusWindow'][_0x460b59(0x28d)];},Window_ShopStatus['prototype'][_0x4855d9(0x5ab)]=function(){const _0x467d6f=_0x4855d9;return VisuMZ[_0x467d6f(0x5e1)]&&VisuMZ[_0x467d6f(0x5e1)][_0x467d6f(0x4e9)][_0x467d6f(0x252)]['KeyItemProtect']&&DataManager[_0x467d6f(0x47a)](this[_0x467d6f(0x1de)])?![]:this[_0x467d6f(0x1de)][_0x467d6f(0x2d5)];},Window_ShopStatus['prototype'][_0x4855d9(0x31e)]=function(_0x29a406,_0x1d3995,_0xff9f87){const _0x3a72bd=_0x4855d9;if(!this[_0x3a72bd(0x4b6)]()&&!DataManager[_0x3a72bd(0x281)](this['_item']))return![];if(DataManager['isKeyItem'](this[_0x3a72bd(0x1de)])&&!$dataSystem[_0x3a72bd(0x2a5)]){const _0x424199=TextManager[_0x3a72bd(0x3b0)];this[_0x3a72bd(0x2fe)](_0x424199,_0x29a406,_0x1d3995,_0xff9f87,!![],_0x3a72bd(0x589));}else{const _0x37e4c7=TextManager[_0x3a72bd(0x5c8)];this[_0x3a72bd(0x2fe)](_0x37e4c7,_0x29a406,_0x1d3995,_0xff9f87,!![]);const _0x2ab7ac=this['getItemQuantityText']();this[_0x3a72bd(0x2fe)](_0x2ab7ac,_0x29a406,_0x1d3995,_0xff9f87,![],_0x3a72bd(0x4d8));}return this['drawItemDarkRect'](_0x29a406,_0x1d3995,_0xff9f87),this[_0x3a72bd(0x35b)](),!![];},Window_ShopStatus[_0x4855d9(0x3d0)]['getItemQuantityText']=function(){const _0x4cbf74=_0x4855d9,_0x37feae=_0x4cbf74(0x241);if(this['_customItemInfo'][_0x37feae])return this[_0x4cbf74(0x4cd)][_0x37feae];const _0x3a323f=VisuMZ[_0x4cbf74(0x37f)][_0x4cbf74(0x4e9)][_0x4cbf74(0x323)][_0x4cbf74(0x268)];return _0x3a323f['format']($gameParty[_0x4cbf74(0x450)](this['_item']));},Window_ShopStatus[_0x4855d9(0x3d0)]['drawItemOccasion']=function(_0x35a785,_0x5c89df,_0x547471){const _0x43c631=_0x4855d9,_0x2afe01=this['getItemOccasionText']();return this[_0x43c631(0x2fe)](_0x2afe01,_0x35a785,_0x5c89df,_0x547471,![],_0x43c631(0x589)),this[_0x43c631(0x3c0)](_0x35a785,_0x5c89df,_0x547471),this['resetFontSettings'](),!![];},Window_ShopStatus['prototype'][_0x4855d9(0x508)]=function(){const _0x43ea06=_0x4855d9,_0x4e6ddf=_0x43ea06(0x573);if(this[_0x43ea06(0x4cd)][_0x4e6ddf])return this[_0x43ea06(0x4cd)][_0x4e6ddf];const _0xadf327=VisuMZ['ItemsEquipsCore'][_0x43ea06(0x4e9)][_0x43ea06(0x1eb)],_0x1239e0=_0x43ea06(0x607)[_0x43ea06(0x4b0)](this['_item'][_0x43ea06(0x46c)]);return _0xadf327[_0x1239e0];},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x25c)]=function(_0x3d1687,_0x4b791b,_0x44b6a7){const _0x58ee96=_0x4855d9,_0x370b79=this['getItemScopeText']();return this[_0x58ee96(0x2fe)](_0x370b79,_0x3d1687,_0x4b791b,_0x44b6a7,![],'center'),this[_0x58ee96(0x3c0)](_0x3d1687,_0x4b791b,_0x44b6a7),this[_0x58ee96(0x35b)](),!![];},Window_ShopStatus['prototype'][_0x4855d9(0x3ad)]=function(){const _0x510f19=_0x4855d9,_0x17b62f='SCOPE';if(this[_0x510f19(0x4cd)][_0x17b62f])return this['_customItemInfo'][_0x17b62f];const _0x3156b1=VisuMZ['ItemsEquipsCore'][_0x510f19(0x4e9)][_0x510f19(0x1eb)];if(Imported[_0x510f19(0x4b5)]){const _0x24b739=this[_0x510f19(0x1de)][_0x510f19(0x37a)];if(_0x24b739[_0x510f19(0x325)](/<TARGET:[ ](.*)>/i)){const _0x3e33e9=String(RegExp['$1']);if(_0x3e33e9[_0x510f19(0x325)](/(\d+) RANDOM ANY/i))return _0x3156b1[_0x510f19(0x499)][_0x510f19(0x4b0)](Number(RegExp['$1']));else{if(_0x3e33e9[_0x510f19(0x325)](/(\d+) RANDOM (?:ENEMY|ENEMIES|FOE|FOES)/i))return _0x3156b1[_0x510f19(0x390)][_0x510f19(0x4b0)](Number(RegExp['$1']));else{if(_0x3e33e9[_0x510f19(0x325)](/(\d+) RANDOM (?:ALLY|ALLIES|FRIEND|FRIENDS)/i))return _0x3156b1[_0x510f19(0x544)][_0x510f19(0x4b0)](Number(RegExp['$1']));else{if(_0x3e33e9[_0x510f19(0x325)](/ALL (?:ALLY|ALLIES|FRIEND|FRIENDS) (?:BUT|EXCEPT) (?:USER|SELF)/i))return _0x3156b1[_0x510f19(0x5af)];else{if(_0x3e33e9[_0x510f19(0x325)](/ALLY OR ENEMY/i))return _0x3156b1['ScopeAllyOrEnemy']||_0x3156b1[_0x510f19(0x2ca)];else{if(_0x3e33e9[_0x510f19(0x325)](/ENEMY OR ALLY/i))return _0x3156b1['ScopeEnemyOrAlly']||_0x3156b1['Scope1'];}}}}}}}const _0x485473=_0x510f19(0x599)[_0x510f19(0x4b0)](this[_0x510f19(0x1de)][_0x510f19(0x4e4)]);return _0x3156b1[_0x485473];},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x49f)]=function(_0x16ab94,_0xea587a,_0x46da56){const _0x1a366c=_0x4855d9,_0xad0f58=this['getItemSpeedLabel']();this[_0x1a366c(0x2fe)](_0xad0f58,_0x16ab94,_0xea587a,_0x46da56,!![]);const _0x15a531=this[_0x1a366c(0x5b0)]();return this[_0x1a366c(0x2fe)](_0x15a531,_0x16ab94,_0xea587a,_0x46da56,![],_0x1a366c(0x4d8)),this['drawItemDarkRect'](_0x16ab94,_0xea587a,_0x46da56),this['resetFontSettings'](),!![];},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x297)]=function(){const _0x3ea50f=_0x4855d9;return VisuMZ['ItemsEquipsCore'][_0x3ea50f(0x4e9)]['StatusWindow'][_0x3ea50f(0x564)];},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x5b0)]=function(){const _0x2e9468=_0x4855d9,_0x49b051=_0x2e9468(0x4d2);if(this[_0x2e9468(0x4cd)][_0x49b051])return this[_0x2e9468(0x4cd)][_0x49b051];const _0x5dd650=this[_0x2e9468(0x1de)]['speed'];if(_0x5dd650>=0x7d0)return VisuMZ[_0x2e9468(0x37f)][_0x2e9468(0x4e9)][_0x2e9468(0x1eb)]['Speed2000'];else{if(_0x5dd650>=0x3e8)return VisuMZ[_0x2e9468(0x37f)][_0x2e9468(0x4e9)][_0x2e9468(0x1eb)][_0x2e9468(0x50d)];else{if(_0x5dd650>0x0)return VisuMZ[_0x2e9468(0x37f)][_0x2e9468(0x4e9)][_0x2e9468(0x1eb)][_0x2e9468(0x48d)];else{if(_0x5dd650===0x0)return VisuMZ[_0x2e9468(0x37f)][_0x2e9468(0x4e9)][_0x2e9468(0x1eb)][_0x2e9468(0x319)];else{if(_0x5dd650>-0x3e8)return VisuMZ[_0x2e9468(0x37f)]['Settings']['StatusWindow'][_0x2e9468(0x3ee)];else{if(_0x5dd650>-0x7d0)return VisuMZ['ItemsEquipsCore'][_0x2e9468(0x4e9)]['StatusWindow'][_0x2e9468(0x491)];else return _0x5dd650<=-0x7d0?VisuMZ['ItemsEquipsCore']['Settings'][_0x2e9468(0x1eb)]['SpeedNeg2000']:_0x2e9468(0x54f);}}}}}},Window_ShopStatus['prototype'][_0x4855d9(0x312)]=function(_0x2f60cc,_0x34532d,_0x1b7088){const _0x4bb109=_0x4855d9,_0x4595f7=this['getItemSuccessRateLabel']();this[_0x4bb109(0x2fe)](_0x4595f7,_0x2f60cc,_0x34532d,_0x1b7088,!![]);const _0x1162e9=this[_0x4bb109(0x2b3)]();return this[_0x4bb109(0x2fe)](_0x1162e9,_0x2f60cc,_0x34532d,_0x1b7088,![],_0x4bb109(0x4d8)),this[_0x4bb109(0x3c0)](_0x2f60cc,_0x34532d,_0x1b7088),this[_0x4bb109(0x35b)](),!![];},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x2d7)]=function(){const _0x2d519c=_0x4855d9;return VisuMZ[_0x2d519c(0x37f)][_0x2d519c(0x4e9)][_0x2d519c(0x1eb)]['LabelSuccessRate'];},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x2b3)]=function(){const _0x1f786a=_0x4855d9,_0x12348c=_0x1f786a(0x3d4);if(this[_0x1f786a(0x4cd)][_0x12348c])return this[_0x1f786a(0x4cd)][_0x12348c];if(Imported[_0x1f786a(0x4b5)]){const _0x202d05=this[_0x1f786a(0x1de)]['note'];if(_0x202d05['match'](/<ALWAYS HIT>/i))return'100%';else{if(_0x202d05[_0x1f786a(0x325)](/<ALWAYS HIT RATE: (\d+)([%％])>/i))return _0x1f786a(0x4ae)[_0x1f786a(0x4b0)](Number(RegExp['$1']));}}return'%1%'[_0x1f786a(0x4b0)](this[_0x1f786a(0x1de)]['successRate']);},Window_ShopStatus['prototype'][_0x4855d9(0x4a7)]=function(_0x6de873,_0x50c06e,_0x34177e){const _0x4046f2=_0x4855d9,_0x51a836=this['getItemRepeatsLabel']();this[_0x4046f2(0x2fe)](_0x51a836,_0x6de873,_0x50c06e,_0x34177e,!![]);const _0x279164=this[_0x4046f2(0x610)]();return this[_0x4046f2(0x2fe)](_0x279164,_0x6de873,_0x50c06e,_0x34177e,![],'right'),this[_0x4046f2(0x3c0)](_0x6de873,_0x50c06e,_0x34177e),this[_0x4046f2(0x35b)](),!![];},Window_ShopStatus['prototype'][_0x4855d9(0x4b7)]=function(){const _0x3f9dec=_0x4855d9;return VisuMZ[_0x3f9dec(0x37f)][_0x3f9dec(0x4e9)][_0x3f9dec(0x1eb)]['LabelRepeats'];},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x610)]=function(){const _0x32132f=_0x4855d9,_0x3514f7=_0x32132f(0x495);if(this[_0x32132f(0x4cd)][_0x3514f7])return this['_customItemInfo'][_0x3514f7];const _0x4ec730=_0x32132f(0x4a3);return _0x4ec730['format'](this[_0x32132f(0x1de)][_0x32132f(0x545)]);},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x362)]=function(_0x45caf6,_0x1db8cd,_0x1dd845){const _0x4b6a14=_0x4855d9,_0x209b61=this[_0x4b6a14(0x414)]();this[_0x4b6a14(0x2fe)](_0x209b61,_0x45caf6,_0x1db8cd,_0x1dd845,!![]);const _0x462136=this[_0x4b6a14(0x399)]();return this[_0x4b6a14(0x2fe)](_0x462136,_0x45caf6,_0x1db8cd,_0x1dd845,![],_0x4b6a14(0x4d8)),this['drawItemDarkRect'](_0x45caf6,_0x1db8cd,_0x1dd845),this[_0x4b6a14(0x35b)](),!![];},Window_ShopStatus['prototype'][_0x4855d9(0x414)]=function(){const _0x6cf428=_0x4855d9;return VisuMZ[_0x6cf428(0x37f)][_0x6cf428(0x4e9)][_0x6cf428(0x1eb)][_0x6cf428(0x234)];},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x399)]=function(){const _0x566b93=_0x4855d9,_0x1e5e10=_0x566b93(0x4d6);if(this[_0x566b93(0x4cd)][_0x1e5e10])return this[_0x566b93(0x4cd)][_0x1e5e10];if(DataManager[_0x566b93(0x593)]&&DataManager[_0x566b93(0x593)](this['_item']))return TextManager[_0x566b93(0x40a)];const _0x26b064=VisuMZ['ItemsEquipsCore'][_0x566b93(0x4e9)][_0x566b93(0x1eb)],_0x2636b5=_0x566b93(0x4d0)[_0x566b93(0x4b0)](this[_0x566b93(0x1de)][_0x566b93(0x383)]);return _0x26b064[_0x2636b5];},Window_ShopStatus[_0x4855d9(0x3d0)]['drawItemDamage']=function(_0x4c7e62,_0x23769a,_0x384a6c){const _0x22c27f=_0x4855d9;if(this[_0x22c27f(0x1de)][_0x22c27f(0x2f3)]['type']<=0x0)return _0x23769a;if(this['drawItemDamageElement'](_0x4c7e62,_0x23769a,_0x384a6c))_0x23769a+=this[_0x22c27f(0x4dc)]();if(this[_0x22c27f(0x38c)](_0x4c7e62,_0x23769a,_0x384a6c))_0x23769a+=this[_0x22c27f(0x4dc)]();return this[_0x22c27f(0x35b)](),_0x23769a;},Window_ShopStatus[_0x4855d9(0x3d0)]['drawItemDamageElement']=function(_0x2966b2,_0x4de29f,_0xd82455){const _0x5a7085=_0x4855d9,_0x303489=this[_0x5a7085(0x4f2)]();this['drawItemKeyData'](_0x303489,_0x2966b2,_0x4de29f,_0xd82455,!![]);const _0x1c1dd5=this[_0x5a7085(0x493)]();return this[_0x5a7085(0x2fe)](_0x1c1dd5,_0x2966b2,_0x4de29f,_0xd82455,![],_0x5a7085(0x4d8)),this[_0x5a7085(0x3c0)](_0x2966b2,_0x4de29f,_0xd82455),this['resetFontSettings'](),!![];},Window_ShopStatus['prototype']['getItemDamageElementLabel']=function(){const _0x10158f=_0x4855d9;return VisuMZ[_0x10158f(0x37f)][_0x10158f(0x4e9)]['StatusWindow']['LabelElement'];},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x493)]=function(){const _0x4b8106=_0x4855d9,_0x14fd4c=_0x4b8106(0x228);if(this[_0x4b8106(0x4cd)][_0x14fd4c])return this['_customItemInfo'][_0x14fd4c];if(this[_0x4b8106(0x1de)][_0x4b8106(0x2f3)]['elementId']<=-0x1)return VisuMZ[_0x4b8106(0x37f)][_0x4b8106(0x4e9)][_0x4b8106(0x1eb)][_0x4b8106(0x54d)];else return this[_0x4b8106(0x1de)][_0x4b8106(0x2f3)]['elementId']===0x0?VisuMZ[_0x4b8106(0x37f)]['Settings'][_0x4b8106(0x1eb)][_0x4b8106(0x5f0)]:$dataSystem[_0x4b8106(0x489)][this[_0x4b8106(0x1de)]['damage']['elementId']];},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x38c)]=function(_0x3107d2,_0x2e11fd,_0x5eb509){const _0x18a2fd=_0x4855d9,_0x22c3b4=this[_0x18a2fd(0x588)]();this[_0x18a2fd(0x2fe)](_0x22c3b4,_0x3107d2,_0x2e11fd,_0x5eb509,!![]),this[_0x18a2fd(0x284)]();const _0x541361=this[_0x18a2fd(0x336)](),_0x49224b=ColorManager[_0x18a2fd(0x2ce)]([0x0,0x0,0x2,0x1,0x3,0x1,0x3][this[_0x18a2fd(0x1de)][_0x18a2fd(0x2f3)]['type']]);return this[_0x18a2fd(0x2ba)](_0x49224b),this[_0x18a2fd(0x2fe)](_0x541361,_0x3107d2,_0x2e11fd,_0x5eb509,![],'right'),this[_0x18a2fd(0x3c0)](_0x3107d2,_0x2e11fd,_0x5eb509),this[_0x18a2fd(0x35b)](),!![];},Window_ShopStatus['prototype'][_0x4855d9(0x588)]=function(){const _0xcbf59e=_0x4855d9;return Imported['VisuMZ_1_BattleCore']&&DataManager[_0xcbf59e(0x2ff)](this['_item'])!==_0xcbf59e(0x3a0)?this[_0xcbf59e(0x358)]():this[_0xcbf59e(0x5b3)]();},Window_ShopStatus[_0x4855d9(0x3d0)]['getItemDamageAmountLabelOriginal']=function(){const _0x46a84c=_0x4855d9,_0x132a09=VisuMZ['ItemsEquipsCore'][_0x46a84c(0x4e9)]['StatusWindow'],_0xa99e38=_0x46a84c(0x2c8)[_0x46a84c(0x4b0)](this[_0x46a84c(0x1de)][_0x46a84c(0x2f3)][_0x46a84c(0x48c)]),_0x43bddd=[null,TextManager['hp'],TextManager['mp'],TextManager['hp'],TextManager['mp'],TextManager['hp'],TextManager['mp']][this[_0x46a84c(0x1de)][_0x46a84c(0x2f3)][_0x46a84c(0x48c)]];return _0x132a09[_0xa99e38][_0x46a84c(0x4b0)](_0x43bddd);},Window_ShopStatus['prototype']['setupItemDamageTempActors']=function(){const _0x29b79f=_0x4855d9,_0x193080=$gameActors[_0x29b79f(0x5ee)](0x1);this['_tempActorA']=JsonEx['makeDeepCopy'](_0x193080),this[_0x29b79f(0x4ba)]=JsonEx['makeDeepCopy'](_0x193080);},Window_ShopStatus['prototype'][_0x4855d9(0x336)]=function(){const _0x509693=_0x4855d9,_0x1bacd7='DAMAGE\x20MULTIPLIER';if(this[_0x509693(0x4cd)][_0x1bacd7])return this['_customItemInfo'][_0x1bacd7];return Imported[_0x509693(0x4b5)]&&DataManager['getDamageStyle'](this[_0x509693(0x1de)])!==_0x509693(0x3a0)?this[_0x509693(0x32a)]():this[_0x509693(0x4bf)]();},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x4bf)]=function(){const _0x504dde=_0x4855d9;window['a']=this['_tempActorA'],window['b']=this[_0x504dde(0x4ba)],this['_tempActorA'][_0x504dde(0x3b1)](!![]),this[_0x504dde(0x4ba)][_0x504dde(0x3b1)]([0x3,0x4][_0x504dde(0x5a2)](this[_0x504dde(0x1de)][_0x504dde(0x2f3)][_0x504dde(0x48c)]));let _0x1ec937=this[_0x504dde(0x1de)]['damage']['formula'];try{const _0x360c3b=Math['max'](eval(_0x1ec937),0x0)/window['a'][_0x504dde(0x498)];return this['revertGlobalNamespaceVariables'](),isNaN(_0x360c3b)?_0x504dde(0x54f):'%1%'[_0x504dde(0x4b0)](Math[_0x504dde(0x571)](_0x360c3b*0x64));}catch(_0x4aa17e){return $gameTemp['isPlaytest']()&&(console[_0x504dde(0x52f)](_0x504dde(0x33f)[_0x504dde(0x4b0)](this[_0x504dde(0x1de)][_0x504dde(0x2ea)])),console[_0x504dde(0x52f)](_0x4aa17e)),this[_0x504dde(0x3f3)](),'?????';}},Window_ShopStatus['prototype'][_0x4855d9(0x3f3)]=function(){window['a']=undefined,window['b']=undefined;},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x4e3)]=function(_0x547892,_0x4166eb,_0x229dc3){const _0x3c7e5f=_0x4855d9;if(!this[_0x3c7e5f(0x43f)]())return _0x4166eb;if(this['drawItemEffectsHpRecovery'](_0x547892,_0x4166eb,_0x229dc3))_0x4166eb+=this[_0x3c7e5f(0x4dc)]();if(this[_0x3c7e5f(0x3f5)](_0x547892,_0x4166eb,_0x229dc3))_0x4166eb+=this['lineHeight']();if(this[_0x3c7e5f(0x5f4)](_0x547892,_0x4166eb,_0x229dc3))_0x4166eb+=this[_0x3c7e5f(0x4dc)]();if(this[_0x3c7e5f(0x209)](_0x547892,_0x4166eb,_0x229dc3))_0x4166eb+=this[_0x3c7e5f(0x4dc)]();if(this[_0x3c7e5f(0x61b)](_0x547892,_0x4166eb,_0x229dc3))_0x4166eb+=this[_0x3c7e5f(0x4dc)]();if(this[_0x3c7e5f(0x302)](_0x547892,_0x4166eb,_0x229dc3))_0x4166eb+=this['lineHeight']();if(this[_0x3c7e5f(0x454)](_0x547892,_0x4166eb,_0x229dc3))_0x4166eb+=this[_0x3c7e5f(0x4dc)]();if(this[_0x3c7e5f(0x5b9)](_0x547892,_0x4166eb,_0x229dc3))_0x4166eb+=this[_0x3c7e5f(0x4dc)]();if(this['drawItemEffectsRemovedStatesBuffs'](_0x547892,_0x4166eb,_0x229dc3))_0x4166eb+=this[_0x3c7e5f(0x4dc)]();return this[_0x3c7e5f(0x35b)](),_0x4166eb;},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x566)]=function(){const _0x56b317=_0x4855d9;return this[_0x56b317(0x1de)][_0x56b317(0x32b)];},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x43f)]=function(){const _0x1fd72c=_0x4855d9;let _0x3a891c=![];this[_0x1fd72c(0x245)]={'rateHP':0x0,'flatHP':0x0,'rateMP':0x0,'flatMP':0x0,'gainTP':0x0,'selfTP':0x0,'addState':[],'removeState':[],'changeBuff':[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],'removeBuff':[],'removeDebuff':[],'addStateBuffChanges':![],'removeStateBuffChanges':![]};const _0x31d8e6=this['getItemEffects']();for(const _0x1bdb5c of _0x31d8e6){switch(_0x1bdb5c['code']){case Game_Action[_0x1fd72c(0x290)]:this[_0x1fd72c(0x245)][_0x1fd72c(0x466)]+=_0x1bdb5c[_0x1fd72c(0x2b6)],this[_0x1fd72c(0x245)]['flatHP']+=_0x1bdb5c[_0x1fd72c(0x327)],_0x3a891c=!![];break;case Game_Action[_0x1fd72c(0x29e)]:this[_0x1fd72c(0x245)]['rateMP']+=_0x1bdb5c[_0x1fd72c(0x2b6)],this[_0x1fd72c(0x245)][_0x1fd72c(0x2ee)]+=_0x1bdb5c[_0x1fd72c(0x327)],_0x3a891c=!![];break;case Game_Action['EFFECT_GAIN_TP']:this[_0x1fd72c(0x245)][_0x1fd72c(0x3cb)]+=_0x1bdb5c[_0x1fd72c(0x2b6)],_0x3a891c=!![];break;case Game_Action[_0x1fd72c(0x1f5)]:this[_0x1fd72c(0x245)]['addState'][_0x1fd72c(0x505)](_0x1bdb5c['dataId']),_0x3a891c=!![];break;case Game_Action[_0x1fd72c(0x4df)]:this[_0x1fd72c(0x245)]['removeState'][_0x1fd72c(0x505)](_0x1bdb5c[_0x1fd72c(0x4fe)]),this['_itemData'][_0x1fd72c(0x1f7)]=!![],_0x3a891c=!![];break;case Game_Action[_0x1fd72c(0x2b4)]:this['_itemData'][_0x1fd72c(0x322)][_0x1bdb5c[_0x1fd72c(0x4fe)]]+=0x1,_0x3a891c=!![];break;case Game_Action[_0x1fd72c(0x48a)]:this['_itemData'][_0x1fd72c(0x322)][_0x1bdb5c['dataId']]-=0x1,_0x3a891c=!![];break;case Game_Action['EFFECT_REMOVE_BUFF']:this[_0x1fd72c(0x245)][_0x1fd72c(0x481)][_0x1fd72c(0x505)](_0x1bdb5c[_0x1fd72c(0x4fe)]),this['_itemData']['removeStateBuffChanges']=!![],_0x3a891c=!![];break;case Game_Action['EFFECT_REMOVE_DEBUFF']:this['_itemData']['removeDebuff'][_0x1fd72c(0x505)](_0x1bdb5c['dataId']),this[_0x1fd72c(0x245)][_0x1fd72c(0x1f7)]=!![],_0x3a891c=!![];break;}}if(this[_0x1fd72c(0x245)]['addState'][_0x1fd72c(0x523)]>0x0)this[_0x1fd72c(0x245)]['addStateBuffChanges']=!![];for(let _0x47f2b3=0x0;_0x47f2b3<this[_0x1fd72c(0x245)][_0x1fd72c(0x322)][_0x1fd72c(0x523)];_0x47f2b3++){if(this['_itemData']['changeBuff'][_0x47f2b3]!==0x0)this[_0x1fd72c(0x245)]['addStateBuffChanges']=!![];}this[_0x1fd72c(0x1de)][_0x1fd72c(0x529)]!==0x0&&(this[_0x1fd72c(0x245)][_0x1fd72c(0x502)]=this[_0x1fd72c(0x1de)]['tpGain'],_0x3a891c=!![]);const _0x120df0=['HP\x20RECOVERY',_0x1fd72c(0x56d),_0x1fd72c(0x203),'HP\x20DAMAGE',_0x1fd72c(0x3cd),_0x1fd72c(0x367),'USER\x20TP\x20GAIN',_0x1fd72c(0x3fb),'REMOVED\x20EFFECTS'];for(const _0x4814ee of _0x120df0){if(this[_0x1fd72c(0x4cd)][_0x4814ee]){_0x3a891c=!![];break;}}return _0x3a891c;},Window_ShopStatus[_0x4855d9(0x3d0)]['drawItemEffectsHpRecovery']=function(_0x55f2e2,_0xd881f7,_0x95f153){const _0x242899=_0x4855d9,_0x3a5154=_0x242899(0x597);if(this[_0x242899(0x245)][_0x242899(0x466)]<=0x0&&this[_0x242899(0x245)][_0x242899(0x305)]<=0x0&&!this[_0x242899(0x4cd)][_0x3a5154])return![];const _0x37d6fa=this[_0x242899(0x5e2)]();this[_0x242899(0x2fe)](_0x37d6fa,_0x55f2e2,_0xd881f7,_0x95f153,!![]);const _0x5ec29e=this['getItemEffectsHpRecoveryText']();return this[_0x242899(0x2ba)](ColorManager[_0x242899(0x2ce)](0x1)),this[_0x242899(0x2fe)](_0x5ec29e,_0x55f2e2,_0xd881f7,_0x95f153,![],_0x242899(0x4d8)),this[_0x242899(0x3c0)](_0x55f2e2,_0xd881f7,_0x95f153),this[_0x242899(0x35b)](),!![];},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x5e2)]=function(){const _0x1adca5=_0x4855d9,_0xa0c633=VisuMZ['ItemsEquipsCore']['Settings'][_0x1adca5(0x1eb)]['LabelRecoverHP'];return _0xa0c633[_0x1adca5(0x4b0)](TextManager['hp']);},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x47f)]=function(){const _0x4531e3=_0x4855d9,_0xfe3274=_0x4531e3(0x597);if(this[_0x4531e3(0x4cd)][_0xfe3274])return this[_0x4531e3(0x4cd)][_0xfe3274];let _0x179bbd='';if(this[_0x4531e3(0x245)]['rateHP']>0x0)_0x179bbd+=_0x4531e3(0x57b)['format'](Math['floor'](this[_0x4531e3(0x245)][_0x4531e3(0x466)]*0x64));if(this[_0x4531e3(0x245)][_0x4531e3(0x466)]>0x0&&this[_0x4531e3(0x245)][_0x4531e3(0x305)]>0x0)_0x179bbd+='\x20';if(this[_0x4531e3(0x245)][_0x4531e3(0x305)]>0x0)_0x179bbd+=_0x4531e3(0x1fa)['format'](this[_0x4531e3(0x245)][_0x4531e3(0x305)]);return _0x179bbd;},Window_ShopStatus[_0x4855d9(0x3d0)]['drawItemEffectsMpRecovery']=function(_0x11ead3,_0x227bfd,_0x433ea3){const _0x53f7c7=_0x4855d9,_0x1ee2a8='MP\x20RECOVERY';if(this[_0x53f7c7(0x245)][_0x53f7c7(0x443)]<=0x0&&this[_0x53f7c7(0x245)][_0x53f7c7(0x2ee)]<=0x0&&!this[_0x53f7c7(0x4cd)][_0x1ee2a8])return![];const _0x4f9824=this[_0x53f7c7(0x41c)]();this[_0x53f7c7(0x2fe)](_0x4f9824,_0x11ead3,_0x227bfd,_0x433ea3,!![]);const _0xa7de6=this['getItemEffectsMpRecoveryText']();return this[_0x53f7c7(0x2ba)](ColorManager['damageColor'](0x3)),this[_0x53f7c7(0x2fe)](_0xa7de6,_0x11ead3,_0x227bfd,_0x433ea3,![],'right'),this[_0x53f7c7(0x3c0)](_0x11ead3,_0x227bfd,_0x433ea3),this[_0x53f7c7(0x35b)](),!![];},Window_ShopStatus[_0x4855d9(0x3d0)]['getItemEffectsMpRecoveryLabel']=function(){const _0x149cb6=_0x4855d9,_0x5a48e3=VisuMZ[_0x149cb6(0x37f)][_0x149cb6(0x4e9)][_0x149cb6(0x1eb)]['LabelRecoverMP'];return _0x5a48e3[_0x149cb6(0x4b0)](TextManager['mp']);},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x403)]=function(){const _0x262343=_0x4855d9,_0x5a059e=_0x262343(0x56d);if(this['_customItemInfo'][_0x5a059e])return this[_0x262343(0x4cd)][_0x5a059e];let _0x32b8ff='';if(this[_0x262343(0x245)][_0x262343(0x443)]>0x0)_0x32b8ff+=_0x262343(0x57b)['format'](Math[_0x262343(0x4e7)](this[_0x262343(0x245)]['rateMP']*0x64));if(this[_0x262343(0x245)]['rateMP']>0x0&&this['_itemData']['flatMP']>0x0)_0x32b8ff+='\x20';if(this[_0x262343(0x245)][_0x262343(0x2ee)]>0x0)_0x32b8ff+='+%1'['format'](this['_itemData']['flatMP']);return _0x32b8ff;},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x5f4)]=function(_0x536337,_0xb75ba,_0x41adf3){const _0x1cb746=_0x4855d9,_0x2a6e39=_0x1cb746(0x203);if(this[_0x1cb746(0x245)][_0x1cb746(0x3cb)]<=0x0&&!this[_0x1cb746(0x4cd)][_0x2a6e39])return![];const _0x1449ef=this[_0x1cb746(0x251)]();this[_0x1cb746(0x2fe)](_0x1449ef,_0x536337,_0xb75ba,_0x41adf3,!![]);const _0x347a64=this['getItemEffectsTpRecoveryText']();return this[_0x1cb746(0x2ba)](ColorManager[_0x1cb746(0x4c7)]()),this[_0x1cb746(0x2fe)](_0x347a64,_0x536337,_0xb75ba,_0x41adf3,![],_0x1cb746(0x4d8)),this[_0x1cb746(0x3c0)](_0x536337,_0xb75ba,_0x41adf3),this[_0x1cb746(0x35b)](),!![];},Window_ShopStatus['prototype'][_0x4855d9(0x251)]=function(){const _0x173e53=_0x4855d9,_0x523e74=VisuMZ[_0x173e53(0x37f)]['Settings']['StatusWindow'][_0x173e53(0x337)];return _0x523e74[_0x173e53(0x4b0)](TextManager['tp']);},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x2fc)]=function(){const _0x2bb121=_0x4855d9,_0x3b99c9=_0x2bb121(0x203);if(this[_0x2bb121(0x4cd)][_0x3b99c9])return this[_0x2bb121(0x4cd)][_0x3b99c9];let _0x639856='';return _0x639856+='+%1'[_0x2bb121(0x4b0)](this[_0x2bb121(0x245)][_0x2bb121(0x3cb)]),_0x639856;},Window_ShopStatus['prototype']['drawItemEffectsSelfTpGain']=function(_0x4c99f4,_0x488646,_0x47eb1){const _0x32f5d0=_0x4855d9,_0x3f1311=_0x32f5d0(0x354);if(this[_0x32f5d0(0x245)]['selfTP']===0x0&&!this[_0x32f5d0(0x4cd)][_0x3f1311])return![];const _0x358c53=this[_0x32f5d0(0x4ca)]();this[_0x32f5d0(0x2fe)](_0x358c53,_0x4c99f4,_0x488646,_0x47eb1,!![]);const _0x274914=this[_0x32f5d0(0x28c)]();return this['_itemData'][_0x32f5d0(0x502)]>0x0?this[_0x32f5d0(0x2ba)](ColorManager[_0x32f5d0(0x4c7)]()):this[_0x32f5d0(0x2ba)](ColorManager[_0x32f5d0(0x32e)]()),this[_0x32f5d0(0x2fe)](_0x274914,_0x4c99f4,_0x488646,_0x47eb1,![],_0x32f5d0(0x4d8)),this['drawItemDarkRect'](_0x4c99f4,_0x488646,_0x47eb1),this[_0x32f5d0(0x35b)](),!![];},Window_ShopStatus['prototype']['getItemEffectsSelfTpGainLabel']=function(){const _0x19465e=_0x4855d9,_0x359e78=VisuMZ[_0x19465e(0x37f)]['Settings']['StatusWindow'][_0x19465e(0x3e9)];return _0x359e78[_0x19465e(0x4b0)](TextManager['tp']);},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x28c)]=function(){const _0x1d1252=_0x4855d9,_0x127937=_0x1d1252(0x354);if(this[_0x1d1252(0x4cd)][_0x127937])return this[_0x1d1252(0x4cd)][_0x127937];let _0x30036e='';return this[_0x1d1252(0x245)][_0x1d1252(0x502)]>0x0?_0x30036e+='+%1'[_0x1d1252(0x4b0)](this[_0x1d1252(0x245)][_0x1d1252(0x502)]):_0x30036e+='%1'[_0x1d1252(0x4b0)](this[_0x1d1252(0x245)][_0x1d1252(0x502)]),_0x30036e;},Window_ShopStatus['prototype'][_0x4855d9(0x209)]=function(_0x5be475,_0x237abc,_0x569491){const _0x5723a6=_0x4855d9,_0x12b835=_0x5723a6(0x543);if(this[_0x5723a6(0x245)][_0x5723a6(0x466)]>=0x0&&this['_itemData'][_0x5723a6(0x305)]>=0x0&&!this[_0x5723a6(0x4cd)][_0x12b835])return![];const _0x5b6d48=this[_0x5723a6(0x5fa)]();this[_0x5723a6(0x2fe)](_0x5b6d48,_0x5be475,_0x237abc,_0x569491,!![]);const _0xdddcf4=this[_0x5723a6(0x3ab)]();return this[_0x5723a6(0x2ba)](ColorManager['damageColor'](0x0)),this['drawItemKeyData'](_0xdddcf4,_0x5be475,_0x237abc,_0x569491,![],_0x5723a6(0x4d8)),this[_0x5723a6(0x3c0)](_0x5be475,_0x237abc,_0x569491),this[_0x5723a6(0x35b)](),!![];},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x5fa)]=function(){const _0x1e7b8d=_0x4855d9,_0x334352=VisuMZ['ItemsEquipsCore'][_0x1e7b8d(0x4e9)][_0x1e7b8d(0x1eb)][_0x1e7b8d(0x4ad)];return _0x334352['format'](TextManager['hp']);},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x3ab)]=function(){const _0x565996=_0x4855d9,_0x1e9fbd=_0x565996(0x543);if(this[_0x565996(0x4cd)][_0x1e9fbd])return this[_0x565996(0x4cd)][_0x1e9fbd];let _0x552596='';if(this['_itemData']['rateHP']<0x0)_0x552596+=_0x565996(0x4ae)['format'](Math[_0x565996(0x4e7)](this[_0x565996(0x245)]['rateHP']*0x64));if(this[_0x565996(0x245)]['rateHP']<0x0&&this['_itemData'][_0x565996(0x305)]<0x0)_0x552596+='\x20';if(this[_0x565996(0x245)]['flatHP']<0x0)_0x552596+='%1'[_0x565996(0x4b0)](this[_0x565996(0x245)][_0x565996(0x305)]);return _0x552596;},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x61b)]=function(_0x11b936,_0x4a5815,_0x59ae24){const _0x244487=_0x4855d9,_0x486506=_0x244487(0x3cd);if(this[_0x244487(0x245)][_0x244487(0x443)]>=0x0&&this[_0x244487(0x245)][_0x244487(0x2ee)]>=0x0&&!this[_0x244487(0x4cd)][_0x486506])return![];const _0x17f025=this[_0x244487(0x5a8)]();this['drawItemKeyData'](_0x17f025,_0x11b936,_0x4a5815,_0x59ae24,!![]);const _0x34ff38=this[_0x244487(0x433)]();return this[_0x244487(0x2ba)](ColorManager[_0x244487(0x2ce)](0x2)),this[_0x244487(0x2fe)](_0x34ff38,_0x11b936,_0x4a5815,_0x59ae24,![],_0x244487(0x4d8)),this[_0x244487(0x3c0)](_0x11b936,_0x4a5815,_0x59ae24),this[_0x244487(0x35b)](),!![];},Window_ShopStatus['prototype'][_0x4855d9(0x5a8)]=function(){const _0x5330a7=_0x4855d9,_0x1476cb=VisuMZ[_0x5330a7(0x37f)][_0x5330a7(0x4e9)][_0x5330a7(0x1eb)][_0x5330a7(0x3fe)];return _0x1476cb[_0x5330a7(0x4b0)](TextManager['mp']);},Window_ShopStatus['prototype']['getItemEffectsMpDamageText']=function(){const _0x262fe7=_0x4855d9,_0x138343='MP\x20DAMAGE';if(this[_0x262fe7(0x4cd)][_0x138343])return this[_0x262fe7(0x4cd)][_0x138343];let _0x2d3aae='';if(this[_0x262fe7(0x245)][_0x262fe7(0x443)]<0x0)_0x2d3aae+='%1%'[_0x262fe7(0x4b0)](Math[_0x262fe7(0x4e7)](this[_0x262fe7(0x245)][_0x262fe7(0x443)]*0x64));if(this[_0x262fe7(0x245)][_0x262fe7(0x443)]<0x0&&this[_0x262fe7(0x245)]['flatMP']<0x0)_0x2d3aae+='\x20';if(this[_0x262fe7(0x245)][_0x262fe7(0x2ee)]<0x0)_0x2d3aae+='%1'['format'](this[_0x262fe7(0x245)][_0x262fe7(0x2ee)]);return _0x2d3aae;},Window_ShopStatus[_0x4855d9(0x3d0)]['drawItemEffectsTpDamage']=function(_0x4743bd,_0x52e2a3,_0x23f105){const _0x283d4a=_0x4855d9,_0x2ed521=_0x283d4a(0x367);if(this[_0x283d4a(0x245)][_0x283d4a(0x3cb)]>=0x0&&!this[_0x283d4a(0x4cd)][_0x2ed521])return![];const _0x2411ca=this['getItemEffectsTpDamageLabel']();this[_0x283d4a(0x2fe)](_0x2411ca,_0x4743bd,_0x52e2a3,_0x23f105,!![]);const _0x296941=this['getItemEffectsTpDamageText']();return this[_0x283d4a(0x2ba)](ColorManager[_0x283d4a(0x32e)]()),this[_0x283d4a(0x2fe)](_0x296941,_0x4743bd,_0x52e2a3,_0x23f105,![],_0x283d4a(0x4d8)),this[_0x283d4a(0x3c0)](_0x4743bd,_0x52e2a3,_0x23f105),this[_0x283d4a(0x35b)](),!![];},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x4fd)]=function(){const _0x10697b=_0x4855d9,_0x4eae47=VisuMZ[_0x10697b(0x37f)]['Settings'][_0x10697b(0x1eb)][_0x10697b(0x2d0)];return _0x4eae47[_0x10697b(0x4b0)](TextManager['tp']);},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x31c)]=function(){const _0x40cc8d=_0x4855d9,_0x4887f8=_0x40cc8d(0x367);if(this[_0x40cc8d(0x4cd)][_0x4887f8])return this[_0x40cc8d(0x4cd)][_0x4887f8];let _0x508b92='';return _0x508b92+='%1'['format'](this[_0x40cc8d(0x245)]['gainTP']),_0x508b92;},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x5b9)]=function(_0x523bcc,_0x2770d1,_0x398560){const _0x5cb5f3=_0x4855d9,_0x2ecb35=_0x5cb5f3(0x3fb);if(!this[_0x5cb5f3(0x245)][_0x5cb5f3(0x479)]&&!this[_0x5cb5f3(0x4cd)][_0x2ecb35])return![];const _0x5198e7=this[_0x5cb5f3(0x471)]();if(_0x5198e7[_0x5cb5f3(0x523)]<=0x0)return![];const _0x14aa37=this['getItemEffectsAddedStatesBuffsLabel']();return this['drawItemKeyData'](_0x14aa37,_0x523bcc,_0x2770d1,_0x398560,!![]),this['drawItemKeyData'](_0x5198e7,_0x523bcc,_0x2770d1,_0x398560,![],_0x5cb5f3(0x4d8)),this[_0x5cb5f3(0x3c0)](_0x523bcc,_0x2770d1,_0x398560),this[_0x5cb5f3(0x35b)](),!![];},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x537)]=function(){const _0x3ea3b3=_0x4855d9;return VisuMZ[_0x3ea3b3(0x37f)][_0x3ea3b3(0x4e9)][_0x3ea3b3(0x1eb)][_0x3ea3b3(0x594)];},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x471)]=function(){const _0x27ac92=_0x4855d9,_0xb275='ADDED\x20EFFECTS';if(this['_customItemInfo'][_0xb275])return this[_0x27ac92(0x4cd)][_0xb275];let _0x5563ae='',_0x45d6da=0x0;const _0x4afeee=0x8;for(const _0xd6c02d of this[_0x27ac92(0x245)][_0x27ac92(0x26a)]){const _0x8e13d=$dataStates[_0xd6c02d];if(_0x8e13d&&_0x8e13d[_0x27ac92(0x3a2)]>0x0){_0x5563ae+=_0x27ac92(0x535)['format'](_0x8e13d[_0x27ac92(0x3a2)]),_0x45d6da++;if(_0x45d6da>=_0x4afeee)return _0x5563ae;}}for(let _0x2be4df=0x0;_0x2be4df<this[_0x27ac92(0x245)][_0x27ac92(0x322)][_0x27ac92(0x523)];_0x2be4df++){const _0x30f95f=this[_0x27ac92(0x245)][_0x27ac92(0x322)][_0x2be4df],_0xdaa57b=Game_BattlerBase[_0x27ac92(0x3d0)]['buffIconIndex'](_0x30f95f,_0x2be4df);if(_0xdaa57b>0x0){_0x5563ae+=_0x27ac92(0x535)['format'](_0xdaa57b),_0x45d6da++;if(_0x45d6da>=_0x4afeee)return _0x5563ae;}}return _0x5563ae;},Window_ShopStatus['prototype'][_0x4855d9(0x301)]=function(_0x47bcac,_0x21fac0,_0x5bbfce){const _0x4d06ad=_0x4855d9,_0x4af2f9=_0x4d06ad(0x50a);if(!this[_0x4d06ad(0x245)][_0x4d06ad(0x1f7)]&&!this[_0x4d06ad(0x4cd)][_0x4af2f9])return![];const _0x1f7626=this[_0x4d06ad(0x49e)]();this[_0x4d06ad(0x2fe)](_0x1f7626,_0x47bcac,_0x21fac0,_0x5bbfce,!![]);const _0x166505=this[_0x4d06ad(0x220)]();return this[_0x4d06ad(0x2fe)](_0x166505,_0x47bcac,_0x21fac0,_0x5bbfce,![],'right'),this[_0x4d06ad(0x3c0)](_0x47bcac,_0x21fac0,_0x5bbfce),this['resetFontSettings'](),!![];},Window_ShopStatus[_0x4855d9(0x3d0)]['getItemEffectsRemovedStatesBuffsLabel']=function(){const _0x5e72b7=_0x4855d9;return VisuMZ[_0x5e72b7(0x37f)]['Settings']['StatusWindow'][_0x5e72b7(0x333)];},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x220)]=function(){const _0x568908=_0x4855d9,_0x25d613=_0x568908(0x50a);if(this[_0x568908(0x4cd)][_0x25d613])return this[_0x568908(0x4cd)][_0x25d613];let _0x44c516='',_0x17eead=0x0;const _0x58c9fe=VisuMZ[_0x568908(0x37f)]['Settings'][_0x568908(0x1eb)][_0x568908(0x240)];for(const _0x48b2c6 of this[_0x568908(0x245)][_0x568908(0x463)]){const _0x443dcc=$dataStates[_0x48b2c6];if(_0x443dcc&&_0x443dcc[_0x568908(0x3a2)]>0x0){_0x44c516+=_0x568908(0x535)[_0x568908(0x4b0)](_0x443dcc[_0x568908(0x3a2)]),_0x17eead++;if(_0x17eead>=_0x58c9fe)return _0x44c516;}}for(let _0x401051=0x0;_0x401051<this[_0x568908(0x245)][_0x568908(0x481)]['length'];_0x401051++){const _0x288655=this[_0x568908(0x245)]['removeBuff'][_0x401051],_0x4b005c=Game_BattlerBase[_0x568908(0x3d0)][_0x568908(0x311)](0x1,_0x288655);if(_0x4b005c>0x0){_0x44c516+=_0x568908(0x535)['format'](_0x4b005c),_0x17eead++;if(_0x17eead>=_0x58c9fe)return _0x44c516;}}for(let _0x48cd72=0x0;_0x48cd72<this['_itemData']['removeDebuff'][_0x568908(0x523)];_0x48cd72++){const _0x36764b=this['_itemData']['removeDebuff'][_0x48cd72],_0x347ec6=Game_BattlerBase[_0x568908(0x3d0)]['buffIconIndex'](-0x1,_0x36764b);if(_0x347ec6>0x0){_0x44c516+=_0x568908(0x535)[_0x568908(0x4b0)](_0x347ec6),_0x17eead++;if(_0x17eead>=_0x58c9fe)return _0x44c516;}}return _0x44c516;},Window_ShopStatus['prototype'][_0x4855d9(0x2a0)]=function(_0x53dcfd,_0x7287e2,_0x4ce7c4){const _0x21881a=_0x4855d9;if(this[_0x21881a(0x1de)][_0x21881a(0x37a)][_0x21881a(0x325)](/<CUSTOM STATUS INFO>\s*([\s\S]*)\s*<\/CUSTOM STATUS INFO>/i)){const _0x5e7e8f=String(RegExp['$1'])[_0x21881a(0x4fc)](/[\r\n]+/);for(const _0x1a2fe9 of _0x5e7e8f){if(_0x1a2fe9[_0x21881a(0x325)](/(.*):[ ](.*)/i)){const _0xa01ee5=String(RegExp['$1'])[_0x21881a(0x626)](),_0x417985=String(RegExp['$2'])['trim']();this[_0x21881a(0x276)](_0xa01ee5,_0x417985,_0x53dcfd,_0x7287e2,_0x4ce7c4),_0x7287e2+=this[_0x21881a(0x4dc)]();}}}return this[_0x21881a(0x35b)](),_0x7287e2;},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x276)]=function(_0x4ad9c7,_0x1ee951,_0x4c5241,_0x3156ce,_0xd75f6d){const _0x1b58a7=_0x4855d9;this['drawItemKeyData'](_0x4ad9c7,_0x4c5241,_0x3156ce,_0xd75f6d,!![]),this['drawItemKeyData'](_0x1ee951,_0x4c5241,_0x3156ce,_0xd75f6d,![],'right'),this[_0x1b58a7(0x3c0)](_0x4c5241,_0x3156ce,_0xd75f6d),this[_0x1b58a7(0x35b)]();},Window_ShopStatus[_0x4855d9(0x3d0)]['drawCustomShopGraphic']=function(){const _0x2be25c=_0x4855d9;if(!this['_item'])return;const _0x52ac32=this[_0x2be25c(0x1de)][_0x2be25c(0x37a)],_0x35c0c0=/<SHOP (?:PICTURE|IMAGE|PICTURE NAME|PICTURE FILENAME|IMAGE NAME|IMAGE FILENAME):[ ](.*)>/gi,_0x2769ce=_0x52ac32[_0x2be25c(0x325)](_0x35c0c0);if(_0x2769ce)for(const _0x2ff78a of _0x2769ce){_0x2ff78a[_0x2be25c(0x325)](_0x35c0c0);const _0x413a00=String(RegExp['$1'])['trim']()||'';if(_0x413a00==='')continue;const _0x1a379f=ImageManager['loadPicture'](_0x413a00);_0x1a379f['addLoadListener'](this['drawCustomShopGraphicLoad']['bind'](this,_0x1a379f,this[_0x2be25c(0x1de)]));}},Window_ShopStatus[_0x4855d9(0x3d0)][_0x4855d9(0x614)]=function(_0xb98736,_0x4bdac0){const _0x18059c=_0x4855d9;if(this[_0x18059c(0x1de)]!==_0x4bdac0)return;if(!_0xb98736)return;if(_0xb98736[_0x18059c(0x428)]<=0x0||_0xb98736['height']<=0x0)return;const _0x3a42ba=_0x4bdac0[_0x18059c(0x37a)];let _0x2c6928=_0x18059c(0x516);_0x3a42ba[_0x18059c(0x325)](/<SHOP (?:PICTURE|IMAGE) LAYER:[ ]FOREGROUND>/i)&&(_0x2c6928=_0x18059c(0x4db));const _0x44f6fd=_0x2c6928===_0x18059c(0x516)?this[_0x18059c(0x581)]:this[_0x18059c(0x45e)];let _0x6c7aea=this['innerWidth'],_0x2243e5=this['innerHeight'];_0x3a42ba[_0x18059c(0x325)](/<SHOP (?:PICTURE|IMAGE) MAX WIDTH:[ ](\d+)>/i)&&(_0x6c7aea=Number(RegExp['$1']));_0x3a42ba[_0x18059c(0x325)](/<SHOP (?:PICTURE|IMAGE) MAX HEIGHT:[ ](\d+)>/i)&&(_0x2243e5=Number(RegExp['$1']));_0x3a42ba[_0x18059c(0x325)](/<SHOP (?:PICTURE|IMAGE) MAX DIMENSIONS:[ ](\d+),[ ]*(\d+)>/i)&&(_0x6c7aea=Number(RegExp['$1']),_0x2243e5=Number(RegExp['$2']));const _0xb8aef7=Math['min'](0x1,_0x6c7aea/_0xb98736[_0x18059c(0x428)],_0x2243e5/_0xb98736['height']);let _0x47707b=0x0,_0x4eac33=0x0,_0x568201=Math['floor'](_0xb98736['width']*_0xb8aef7),_0x4b7127=Math['floor'](_0xb98736[_0x18059c(0x4be)]*_0xb8aef7),_0x2d84c3=_0x18059c(0x589);_0x3a42ba['match'](/<SHOP (?:PICTURE|IMAGE) (?:ALIGN|ALIGNMENT):[ ](LEFT|CENTER|RIGHT)>/i)&&(_0x2d84c3=String(RegExp['$1'])[_0x18059c(0x293)]()['trim']());if(_0x2d84c3===_0x18059c(0x37b))_0x47707b=0x0;else _0x2d84c3===_0x18059c(0x589)?_0x47707b=Math[_0x18059c(0x571)]((this[_0x18059c(0x47e)]-_0x568201)/0x2):_0x47707b=this[_0x18059c(0x47e)]-_0x568201;let _0x2282bf=_0x18059c(0x3be);_0x3a42ba[_0x18059c(0x325)](/<SHOP (?:PICTURE|IMAGE) POSITION:[ ](TOP|MIDDLE|BOTTOM)>/i)&&(_0x2282bf=String(RegExp['$1'])[_0x18059c(0x293)]()[_0x18059c(0x626)]());if(_0x2282bf==='top')_0x4eac33=0x0;else _0x2282bf===_0x18059c(0x3be)?_0x4eac33=Math[_0x18059c(0x571)]((this['innerHeight']-_0x4b7127)/0x2):_0x4eac33=this[_0x18059c(0x3d2)]-_0x4b7127;_0x3a42ba[_0x18059c(0x325)](/<SHOP (?:PICTURE|IMAGE) OFFSET X:[ ]([\+\-]\d+)>/i)&&(_0x47707b+=Number(RegExp['$1']));_0x3a42ba[_0x18059c(0x325)](/<SHOP (?:PICTURE|IMAGE) OFFSET Y:[ ]([\+\-]\d+)>/i)&&(_0x4eac33+=Number(RegExp['$1']));_0x3a42ba[_0x18059c(0x325)](/<SHOP (?:PICTURE|IMAGE) OFFSET:[ ]([\+\-]\d+),[ ]*([\+\-]\d+)>/i)&&(_0x47707b+=Number(RegExp['$1']),_0x4eac33+=Number(RegExp['$2']));let _0x1aa403=0xff;if(_0x3a42ba[_0x18059c(0x325)](/<SHOP (?:PICTURE|IMAGE) OPACITY:[ ](\d+)>/i))_0x1aa403=Number(RegExp['$1']);else _0x3a42ba[_0x18059c(0x325)](/<SHOP (?:PICTURE|IMAGE) OPACITY:[ ](\d+)([%％])>/i)&&(_0x1aa403=Math['round'](Number(RegExp['$1'])*0.01*0xff)[_0x18059c(0x340)](0x0,0xff));_0x44f6fd[_0x18059c(0x294)]=_0x1aa403,_0x44f6fd[_0x18059c(0x43c)](_0xb98736,0x0,0x0,_0xb98736[_0x18059c(0x428)],_0xb98736[_0x18059c(0x4be)],_0x47707b,_0x4eac33,_0x568201,_0x4b7127),_0x44f6fd[_0x18059c(0x294)]=0xff;},VisuMZ[_0x4855d9(0x37f)][_0x4855d9(0x46e)]=function(_0x1215c3){const _0x5312fe=_0x4855d9;if(_0x1215c3===null||typeof _0x1215c3!=='object')return _0x1215c3;const _0xb501c9=Array[_0x5312fe(0x447)](_0x1215c3)?[]:Object[_0x5312fe(0x4e1)](Object[_0x5312fe(0x318)](_0x1215c3));for(const _0x8bb3f7 in _0x1215c3){Object['prototype']['hasOwnProperty'][_0x5312fe(0x60d)](_0x1215c3,_0x8bb3f7)&&(_0xb501c9[_0x8bb3f7]=typeof _0x1215c3[_0x8bb3f7]===_0x5312fe(0x364)&&_0x1215c3[_0x8bb3f7]!==null?VisuMZ[_0x5312fe(0x37f)]['deepCopy'](_0x1215c3[_0x8bb3f7]):_0x1215c3[_0x8bb3f7]);}return _0xb501c9;};