/**
 * @fileOverview PasswordCheckFormクラスを記述したファイルです。
 */
import { Form } from '../../../controller/Form.js';
/**
 * @class PasswordCheckForm
 *
 * @extends Form
 */
export declare class PasswordCheckForm extends Form {
    onOkScript: string;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * パスワードの確認。
     */
    private checkPassword;
}
//# sourceMappingURL=PasswordCheckForm.d.ts.map