/**
 * @fileOverview {@link VideoField}クラスを記述したファイルです。
 */
import { StreamingField } from './StreamingField.js';
/**
 * @class VideoField
 * 動画ファイルアップロードフィールドクラス。
 * @extends StreamingField
 * @deprecated UploadFieldに移行してください。
 */
export class VideoField extends StreamingField {
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
    }
    /**
     * HTMLエレメントとの対応付けを行います。
     * <pre>
     * 削除チェックボックス、ダウンロードリンクなどの設定を行います。
     * </pre>
     */
    attach() {
        super.attach();
        const player = this.getPlayer();
        player.attr('width', this.playerWidth);
        player.attr('height', this.playerHeight);
    }
}
