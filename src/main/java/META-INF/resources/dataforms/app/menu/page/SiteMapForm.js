/**
 * @fileOverview {@link SideMenuForm}クラスを記述したファイルです。
 */
import { MenuForm } from './MenuForm.js';
/**
 * サイトマップフォームクラスです。
 * @extends MenuForm
 */
export class SiteMapForm extends MenuForm {
    /**
     * メニュー。
     */
    menu;
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
        this.menu = null;
    }
    /**
     * ページの各エレメントとの対応付け.
     */
    attach() {
        super.attach();
        this.menu = this.newInstance(this.menuInfo);
        this.menu.init();
        this.menu.attach();
    }
}
