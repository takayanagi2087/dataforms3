/**
 * @fileOverview {@link PasskeySingleSelectField}クラスを記述したファイルです。
 */
import { SingleSelectField } from '../../../field/common/SingleSelectField.js';
import { JsonResponse } from '../../../response/JsonResponse.js';
/*
type PasskeyOption = {
    value: string | number;
    name: string;
};*/
/**
 * @class PasskeySingleSelectField
 *
 * @extends SingleSelectField
 */
export class PasskeySingleSelectField extends SingleSelectField {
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
    /**
     * サーバーからパスキーのリストを取得します。
     * @param loginId ログインID。
     */
    async getPasskeyList(loginId) {
        try {
            const method = this.getWebMethod('getPasskeyList');
            const r = await method.execute('loginId=' + loginId);
            if (r.status == JsonResponse.SUCCESS) {
                const options = r.result;
                this.setOptionList(options);
                if (options.length > 0) {
                    this.get().val(options[0].value);
                }
            }
            logger.dir(r);
        }
        catch (e) {
            currentPage.reportError(e);
        }
    }
}
