<?php
/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the installation.
 * You don't have to use the website, you can copy this file to "wp-config.php"
 * and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * Database settings
 * * Secret keys
 * * Database table prefix
 * * ABSPATH
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/
 *
 * @package WordPress
 */

// ** Database settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define( 'DB_NAME', 'generate-design-portfolio' );

/** Database username */
define( 'DB_USER', 'root' );

/** Database password */
define( 'DB_PASSWORD', '' );

/** Database hostname */
define( 'DB_HOST', 'localhost' );

/** Database charset to use in creating database tables. */
define( 'DB_CHARSET', 'utf8mb4' );

/** The database collate type. Don't change this if in doubt. */
define( 'DB_COLLATE', '' );

/**#@+
 * Authentication unique keys and salts.
 *
 * Change these to different unique phrases! You can generate these using
 * the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}.
 *
 * You can change these at any point in time to invalidate all existing cookies.
 * This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define( 'AUTH_KEY',         '5+*._,_vbj#$R>A485qU6l,saX9 #e!!!Es0$ 1( 2R.u?`*L BAF.v,SS66Jypj' );
define( 'SECURE_AUTH_KEY',  '3CaZ+5Wl%=;o,=4ekuNlDx 5C&[MBP4A#Qx,&rZp1mG@~mcWOW6Xi]A%RRf>J9f]' );
define( 'LOGGED_IN_KEY',    'JtSt971{oslST#dT]^<4!~7.y_HNKoT()^p@c7,NT2g~qA^/6Va{:yJM?$y4BkBc' );
define( 'NONCE_KEY',        'h$xE]I*^PhhiwN)g7Uw[f-*ely4up-`2QFf-1O?`qxmJ{BH1f-<+cy`^+/&:hC7+' );
define( 'AUTH_SALT',        '^Bi3>FK1z_Pr_+J:A+t@B|G~8l<Bhg&wKQ.=Gi+R|M2p_b;p{H WVWdc;C-)6%tg' );
define( 'SECURE_AUTH_SALT', '_X8|j[[R#ZWJH|W|n;o YP1.+)%o~.sOtHjbGO2)Mha~l*9%qhf0-<18]A9nIfo>' );
define( 'LOGGED_IN_SALT',   'L %8*DM}_C&y@d1Q^Lsv?s;!3;NBj^q >)qz.&_3&5/`jog%~M(%v=WoFH7L1w@p' );
define( 'NONCE_SALT',       ' @Lv>A$%!CFupe@*0@mK/-br&52e#$ j/VG8R8N[jS0M7BqDSkN/?9%q8J[;3PVe' );

/**#@-*/

/**
 * WordPress database table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 *
 * At the installation time, database tables are created with the specified prefix.
 * Changing this value after WordPress is installed will make your site think
 * it has not been installed.
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/#table-prefix
 */
$table_prefix = 'wp_';

/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the documentation.
 *
 * @link https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/
 */
define( 'WP_DEBUG', false );

/* Add any custom values between this line and the "stop editing" line. */



/* That's all, stop editing! Happy publishing. */

/** Absolute path to the WordPress directory. */
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}

/** Sets up WordPress vars and included files. */
require_once ABSPATH . 'wp-settings.php';
