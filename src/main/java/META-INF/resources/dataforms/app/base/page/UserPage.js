/**
 * @fileOverview {@link UserPage}クラスを記述したファイルです。
 */
'use strict';
import { BasePage } from './BasePage.js';
/**
 * @class UserPage
 * ユーザ向けページクラス。
 * <pre>
 * 全てのログインユーザが表示可能です。
 * </pre>
 * @extends BasePage
 */
export class UserPage extends BasePage {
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
