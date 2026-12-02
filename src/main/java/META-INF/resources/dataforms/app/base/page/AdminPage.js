/**
 * @fileOverview {@link AdminPage}クラスを記述したファイルです。
 */
'use strict';
import { BasePage } from './BasePage.js';
/**
 * @class AdminPage
 * 監理者向けページクラス。
 * <pre>
 * 管理者権限を持っていないと表示できません。
 * </pre>
 * @extends BasePage
 */
export class AdminPage extends BasePage {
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
