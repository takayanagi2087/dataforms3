/**
 * @fileOverview OnetimePasswordFormクラスを記述したファイルです。
 */
import { Form } from '../../../controller/Form.js';
/**
 * @class OnetimePasswordForm
 *
 * @extends Form
 */
export declare class OnetimePasswordForm extends Form {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * ログインを行います。
     */
    private login;
    /**
     * パスワード再送信。
     */
    private send;
}
//# sourceMappingURL=OnetimePasswordForm.d.ts.map