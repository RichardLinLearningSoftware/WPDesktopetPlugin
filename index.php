<?php
/**
* Plugin name: Pet on your desktop
* Description: A thing on your desktop
* Author: Me yay
* Version: 1.0.6
*/

if (!defined('ABSPATH')) {
    exit;
}

$response = wp_remote_get(
    'https://pxokxpvauwrlusxjzwmc.supabase.co/rest/v1/music?select=*',
    array(
        'headers' => array(
            'apikey' => "sb_publishable_rN8JnrzyR1qxnFqwCsFmRg_v9O_h1Aa"
        )
    )
);

$body = wp_remote_retrieve_body($response);
$data = json_decode($body);

add_action('wp_footer', 'plugin_content');

function plugin_content() {
    ?>
        <div class="viewport"></div>

        <audio src="https://pxokxpvauwrlusxjzwmc.supabase.co/storage/v1/object/public/Musics/level.mp3" id="myAudio"></audio>
        <div class="music-player">
            <h2 id="songName">SongName</h2>
            <p id="composerName">Joe</p>
            <button id="prevSong" type="button">Previous</button>
            <button id="soundButton" type="button">play</button>
            <button id="nextSong" type="button">Next</button>
        </div>
    <?php
}

 
function AddScripts() {
    global $data;

    wp_enqueue_style(
        'plugin-style',
        plugin_dir_url(__FILE__) . 'main.css'
    );

    wp_enqueue_script_module(
        'plugin-script',
        plugin_dir_url(__FILE__) . 'main.js'
    );

    add_action('wp_head', function() use ($data) {
        ?>
        <script>
            window.musicData = <?php echo wp_json_encode($data); ?>;
        </script>
        <?php
    });
}

add_action( 'wp_enqueue_scripts', 'AddScripts' );
