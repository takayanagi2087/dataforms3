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
    login(): Promise<void>;
    /**
     * パスワード再送信。
     */
    send(): Promise<void>;
}
//# sourceMappingURL=OnetimePasswordForm.d.ts.map