/**
 * @fileOverview PasswordRecenryptFormクラスを記述したファイルです。
 */
import { Form } from '../../../controller/Form.js';
import { JsonResponse } from '../../../response/JsonResponse.js';
import { MessagesUtil } from '../../../util/MessagesUtil.js';
import { ValidationError } from '../../../validator/ValidationError.js';
/**
 * @class PasswordRecenryptForm
 *
 * @extends Form
 */
export class PasswordRecenryptForm extends Form {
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
        this.get('reencryptButton').on("click", () => {
            void this.reencrypt();
        });
    }
    /**
     * フォームのバリデーション。
     */
    validateForm() {
        const list = super.validateForm();
        if (list.length == 0) {
            const p = this.get('cryptPassword').val();
            const pc = this.get('cryptPasswordCheck').val();
            if (p != pc) {
                list.push(new ValidationError('cryptPasswordCheck', MessagesUtil.getMessage('error.passwordnotmatch')));
            }
        }
        return list;
    }
    /**
     * 再暗号化処理。
     */
    async reencrypt() {
        try {
            if (this.validate()) {
                const dataforms = this.parent;
                dataforms.resetErrorStatus();
                if (await currentPage.confirm(null, MessagesUtil.getMessage('message.confirmreencrypted'))) {
                    const r = await this.submit('reencrypt');
                    dataforms.resetErrorStatus();
                    if (r.status == JsonResponse.INVALID) {
                        currentPage.setErrorInfo(this.getValidationResult(r), this);
                    }
                    else {
                        currentPage.alert(null, r.result);
                    }
                }
            }
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
}
