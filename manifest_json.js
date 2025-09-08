let json_data = {
    "format_version": 2,
    "header": {
        "name": "",
        "description": "",
        "uuid": "",
        "version": [],
        "min_engine_version": []
    },
    "modules": [
        {
            "type": "resources",
            "uuid": "",
            "version": []
        },
    ]
};

//uuidボタンが押されたときにuuidを更新するための関数
function uuid_updater() {
    let uuid = crypto.randomUUID()
    json_data.header.uuid = uuid
    document.getElementById("uuid1").textContent = uuid;

    uuid = crypto.randomUUID()
    json_data.modules[0].uuid = uuid;
    document.getElementById("uuid2").textContent = uuid;
};

//jsonを入力に同期させる
function updater() {
    json_data.header.name = document.getElementById("input_format_name").value;
    json_data.header.description = document.getElementById("input_format_description").value;
    json_data.header.version = version_converter(document.getElementById("addon_v"), [1, 0, 0]);
    json_data.header.min_engine_version = version_converter(document.getElementById("engine_v"), [1, 21, 0]);
    json_data.modules[0].version = version_converter(document.getElementById("module_v"), [1, 0, 0]);
    json_data.modules[0].type = document.getElementById("pack_type").value;

    //プレビュー
    let json_preview = document.getElementById("formatR_preview");
    json_preview.textContent = custom_json_stringify(json_data);
};

//バージョンの入力を配列に変換
function version_converter(html_element, default_value) {
    let version_array = [];
    if (default_value) {
        for (let i = 0; i < 3; i++) {
            if (html_element.children[i].value != "") {
                version_array[i] = parseInt(html_element.children[i].value);
            } else {
                version_array[i] = default_value[i];
            }
        };
    };
    return version_array;
};

//jsonの表示をきれいにする関数
function custom_json_stringify(obj, space = 4) {
    return JSON.stringify(
        obj,
        (key, value) => {
            if (Array.isArray(value) && key.includes("version")) {
                return JSON.stringify(value);
            }
            return value;
        },
        space
    ).replace(/"\[(.*?)\]"/g, "[$1]")
}

//スクリプトの実行
document.addEventListener("DOMContentLoaded", function () {
    //ロード時に実行
    uuid_updater();
    updater();

    //書き換え時に更新する機能
    document.querySelectorAll(".form").forEach(function (input) {
        input.addEventListener("input", function () {
            //応答時に実行
            updater();
        });
    });

    //uuidを置換する機能
    var uuid_button = document.getElementById("ganerate_uuid");
    uuid_button.addEventListener("click", uuid_updater);
    uuid_button.addEventListener("click", updater);

    //jsonファイルをダウンロードするための機能chatGPTで作った.
    document.getElementById("download_json").addEventListener("click", function () {
        // JSON文字列を生成
        const jsonStr = custom_json_stringify(json_data);

        // Blobを作る（テキストファイル）
        const blob = new Blob([jsonStr], { type: "application/json" });

        // ダウンロード用のURLを生成
        const url = URL.createObjectURL(blob);

        // ダウンロード用のリンクを一時的に作る
        const a = document.createElement("a");
        a.href = url;
        a.download = "manifest.json"; // 保存されるファイル名
        a.click();

        // 使い終わったらURLを解放
        URL.revokeObjectURL(url);
    });
});