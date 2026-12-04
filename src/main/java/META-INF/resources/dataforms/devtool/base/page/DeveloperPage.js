/**
 * @fileOverview {@link DeveloperPage}クラスを記述したファイルです。
 */
'use strict';
import { BasePage } from '../../../app/base/page/BasePage.js';
/**
 * @class DeveloperPage
 * 開発者ページクラス。
 * <pre>
 * 開発者権限を持っていないと表示できません。
 * </pre>
 * @extends BasePage
 */
export class DeveloperPage extends BasePage {
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
    }
}
