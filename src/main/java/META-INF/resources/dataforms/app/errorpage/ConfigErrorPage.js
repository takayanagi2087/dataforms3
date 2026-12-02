/**
 * @fileOverview {@link ConfigErrorPage}クラスを記述したファイルです。
 */
'use strict';
import { Page } from '../../controller/Page.js';
/**
 * @class ConfigErrorPage
 * 設定エラーページクラス。
 * <pre>
 * DB接続関連の設定に問題がある場合に、その原因を表示します。
 * </pre>
 * @extends Page
 */
export class ConfigErrorPage extends Page {
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
    }
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach() {
        super.attach();
    }
}
