/**
 * @fileOverview PasswordRecenryptFormクラスを記述したファイルです。
 */
import { Form } from '../../../controller/Form.js';
import { ValidationError } from '../../../validator/ValidationError.js';
/**
 * @class PasswordRecenryptForm
 *
 * @extends Form
 */
export declare class PasswordRecenryptForm extends Form {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * フォームのバリデーション。
     */
    validateForm(): ValidationError[];
    /**
     * 再暗号化処理。
     */
    private reencrypt;
}
//# sourceMappingURL=PasswordRecenryptForm.d.ts.map