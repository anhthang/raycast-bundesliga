/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** API Key - API key to access Bundesliga data, can be obtained from the network tab of your web browser's developer tools while browsing the Bundesliga website. */
  "apikey": string,
  /** Application State ID - Key identifier for the data to be displayed by the extension. Checkout the README for a step-by-step guide on how to obtain this value. */
  "appstateid": string,
  /** Favorite Club - The club the League Table and My Club widgets follow. */
  "club": "all" | "DFL-CLU-000008" | "DFL-CLU-00000V" | "DFL-CLU-000006" | "DFL-CLU-00000B" | "DFL-CLU-000007" | "DFL-CLU-000004" | "DFL-CLU-00000F" | "DFL-CLU-000010" | "DFL-CLU-00000G" | "DFL-CLU-000009" | "DFL-CLU-00000C" | "DFL-CLU-000017" | "DFL-CLU-00000L" | "DFL-CLU-00000A" | "DFL-CLU-000N6L" | "DFL-CLU-00000E" | "DFL-CLU-000002" | "DFL-CLU-00000D"
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `table` command */
  export type Table = ExtensionPreferences & {}
  /** Preferences accessible in the `result` command */
  export type Result = ExtensionPreferences & {}
  /** Preferences accessible in the `club` command */
  export type Club = ExtensionPreferences & {}
}

declare namespace Preferences {
  namespace Widgets {
    export type NextMatch = ExtensionPreferences & {
  /** Club - The club whose next match the widget shows, or All Clubs for the next match of the league. */
  "club": "all" | "DFL-CLU-000008" | "DFL-CLU-00000V" | "DFL-CLU-000006" | "DFL-CLU-00000B" | "DFL-CLU-000007" | "DFL-CLU-000004" | "DFL-CLU-00000F" | "DFL-CLU-000010" | "DFL-CLU-00000G" | "DFL-CLU-000009" | "DFL-CLU-00000C" | "DFL-CLU-000017" | "DFL-CLU-00000L" | "DFL-CLU-00000A" | "DFL-CLU-000N6L" | "DFL-CLU-00000E" | "DFL-CLU-000002" | "DFL-CLU-00000D"
}
    export type LeagueTable = ExtensionPreferences & {}
    export type Matchday = ExtensionPreferences & {}
    export type MyClub = ExtensionPreferences & {}
  }
}

declare namespace Arguments {
  /** Arguments passed to the `table` command */
  export type Table = {}
  /** Arguments passed to the `result` command */
  export type Result = {}
  /** Arguments passed to the `club` command */
  export type Club = {}
}

