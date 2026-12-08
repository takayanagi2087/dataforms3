/**
 * @fileOverview {@link ImageField}クラスを記述したファイルです。
 */
import { FileField } from './FileField.js';
/**
 * @class ImageField
 * 画像ファイルアップロードフィールドクラス。
 * @extends FileField
 * @deprecated UploadFieldに移行してください。
 */
export class ImageField extends FileField {
    downloadUrl;
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
        this.downloadUrl = null;
    }
    /**
     * HTMLエレメントとの対応付けを行います。
     * <pre>
     * 削除チェックボックス、ダウンロードリンクなどの設定を行います。
     * </pre>
     */
    attach() {
        super.attach();
        const thisField = this;
        const linkid = this.id + '_link';
        const link = this.parent.get(linkid);
        const thumbid = this.id + '_thm'; // サムネイルID.
        const thumb = this.parent.get(thumbid);
        thumb.click(() => {
            const fval = thisField.get().val();
            const val = { fileName: '', size: '', downloadParameter: '', url: '' };
            if (String(fval).length == 0) {
                val.fileName = String(link.attr('data-value') ?? '');
                val.size = String(link.attr('data-size') ?? '');
                val.downloadParameter = String(link.attr('data-dlparam') ?? '');
            }
            else {
                const fl = thisField.get().get()[0].files?.[0];
                if (fl != null) {
                    const url = URL.createObjectURL(fl);
                    val.fileName = fl.name;
                    val.size = String(fl.size);
                    val.url = url;
                    logger.log('url=' + url);
                }
            }
            if (val.fileName.length > 0) {
                this.showImage(val);
            }
        });
    }
    /**
     * ファイルの選択処理。
     * @param fld ファイルフィールド。
     */
    selectFile(fld) {
        super.selectFile(fld);
        const thumbid = this.id + '_thm'; // サムネイルID.
        const thumb = this.parent.get(thumbid);
        this.previewImage(fld, thumb);
    }
    /**
     * 削除チェックボックスの処理を行います。
     */
    delFile() {
        super.delFile();
        // サムネイルの表示制御を追加。
        const thumbid = this.id + '_thm'; // サムネイルID.
        const thumb = this.parent.get(thumbid);
        thumb.attr('src', null);
    }
    /**
     * 画像ファイル指定時のprevie表示。
     * @param inputFile ファイルフィールド。
     * @param thumb サムネイル。
     */
    previewImage(inputFile, thumb) {
        const fileList = inputFile.get()[0].files;
        if (fileList != null && fileList.length > 0) {
            const fileReader = new FileReader();
            // 読み込み後の処理を決めておく
            fileReader.onload = function () {
                // データURIを取得
                const dataUri = this.result;
                // HTMLに書き出し (src属性にデータURIを指定)
                //document.getElementById( "output" ).innerHTML += '<img src="' + dataUri + '">' ;
                thumb.attr('src', dataUri);
            };
            let f = fileList[0];
            if (f !== undefined) {
                fileReader.readAsDataURL(f);
            }
        }
    }
    /**
     * 指定されたURLの画像を表示します。
     * @param img イメージ。
     */
    showImage(img) {
        logger.log('img=' + JSON.stringify(img));
        if (this.parent.id == 'imageForm') {
            return;
        }
        const dlg = currentPage.getComponent('imageDialog');
        if (dlg == null) {
            if (img != null) {
                if (img.url != null) {
                    window.open(img.url, '_image');
                }
                else {
                    let url = location.pathname + '?dfMethod=' + encodeURIComponent(this.getUniqId()) + '.download' + '&' + img.downloadParameter;
                    if (currentPage.csrfToken != null) {
                        url += '&csrfToken=' + currentPage.csrfToken;
                    }
                    window.open(url, '_image');
                }
            }
        }
        else {
            const imgfrm = dlg.getComponent('imageForm');
            const imgfld = imgfrm.getComponent('image');
            logger.dir(imgfld);
            imgfld.setValue(img);
            dlg.showModal();
        }
    }
    /**
     * ファイルフィールドに付随する各種コンポーネントを配置します。
     * @param comp ファイルフィールド。
     */
    addElements(comp) {
        let htmlstr = this.additionalHtmlText;
        let html = htmlstr.replace(/\$\{fieldId\}/g, this.id);
        html = html.replace(/\$\{width\}/g, String(this.thumbnailWidth));
        html = html.replace(/\$\{height\}/g, String(this.thumbnailHeight));
        logger.log('htmlstr=' + html);
        const tag = comp.prop('tagName');
        const type = comp.prop('type');
        if ('INPUT' == tag && type == 'file') {
            comp.after(html);
        }
        else if (tag == 'DIV' || tag == 'SPAN') {
            comp.html(html);
            this.hideDelCheckbox();
            this.find('div').remove();
        }
    }
    /**
     * 値を設定します。
     *
     * @param value 値。
     */
    setValue(value) {
        super.setValue(value);
        const thumbid = this.id + '_thm'; // サムネイルID.
        const thumb = this.parent.get(thumbid);
        this.downloadUrl = null;
        if (value != null) {
            const linkid = this.id + '_link';
            const fnlink = this.parent.get(linkid);
            if (value.url == null) {
                let func = '.downloadThumbnail';
                if (!this.reducedThumbnail) {
                    func = '.download';
                }
                let url = location.pathname + '?dfMethod=' + encodeURIComponent(this.getUniqId()) + func + '&' + value.downloadParameter;
                if (currentPage.csrfToken != null) {
                    url += '&csrfToken=' + currentPage.csrfToken;
                }
                thumb.attr('src', url);
                this.downloadUrl = url;
            }
            else {
                thumb.attr('src', value.url);
                fnlink.attr('href', 'javascript:void(0);');
                this.downloadUrl = value.url;
            }
        }
        else {
            thumb.removeAttr('src');
            thumb.attr('alt', '');
            this.downloadUrl = null;
        }
    }
}
