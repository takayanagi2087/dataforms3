/**
 * @fileOverview {@link MenuForm}クラスを記述したファイルです。
 */
import { Form } from '../../../controller/Form.js';
/**
 * メニューフォーム.
 * メニューを表示するフォームの基本クラスです。
 * @extends MenuForm
 */
export class MenuForm extends Form {
    /*	declare menu: {
            menuGroupList: Record<string, unknown>[];
            update: () => void;
        };
    */
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
    }
    /**
     * ページの各エレメントとの対応付け.
     */
    attach() {
        super.attach();
    }
}
