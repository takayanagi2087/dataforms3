/**
 * @fileOverview {@link MultiUploadField}クラスを記述したファイルです。
 */
import { UploadField } from './UploadField.js';
/**
 * @class MultiUploadField
 * ファイルフィールドクラス。
 * <pre>
 * 各種ファイルフィールドの基底クラスです。
 * </pre>
 * @extends UploadField
 */
export class MultiUploadField extends UploadField {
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
     * ファイルの選択処理。
     * @param fld ファイルフィールド。
     */
    selectFile(fld) {
        const selfileid = this.id + '_selfile'; // 選択ボタンID.
        const selfile = this.parent.get(selfileid);
        const comp = this.get();
        if (comp != null) {
            const el = comp.get()[0];
            let filelist = '';
            for (let i = 0; i < (el.files?.length ?? 0); i++) {
                filelist += '<br/>';
                filelist += el.files[i].name;
            }
            selfile.html(filelist);
            const linkid = this.id + '_link'; // ダウンロードリンク.
            const fnlink = this.parent.get(linkid);
            fnlink.attr('data-value', '');
            fnlink.attr('data-size', '');
            fnlink.attr('data-dlparam', '');
            fnlink.html(String(fnlink.attr('data-value') ?? ''));
            const fnid = this.id + '_fn'; // ファイル名のリンク.
            const fnhidden = this.parent.find("[name='" + this.selectorEscape(fnid) + "']");
            fnhidden.val(fnlink.attr('data-value'));
            this.id = String(fld.attr(this.getIdAttribute()));
            this.showDelCheckbox();
            //			this.setLocalFilePreview(fld, filename);
        }
    }
}
