/**
 * @fileOverview {@link SideMenuForm}クラスを記述したファイルです。
 */
import { MenuForm } from './MenuForm.js';
/**
 * 左側の再度メニューを表示するフォームクラスです.
 * @extends MenuForm
 */
export class SideMenuForm extends MenuForm {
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
