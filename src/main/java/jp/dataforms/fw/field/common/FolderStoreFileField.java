package jp.dataforms.fw.field.common;

import jp.dataforms.fw.dao.sqldatatype.SqlVarchar;

/**
 * フォルダ保存ファイルフィールドクラス。
 * @deprecated jp.dataforms.fw.field.upload.UploadFieldに移行してください。
 */
public class FolderStoreFileField extends FileObjectField implements SqlVarchar {
	/**
	 * フィールド長。
	 */
	private static final int LENGTH = 1024;

	/**
	 * コンストラクタ。
	 */
	public FolderStoreFileField() {
		super(null);
		this.setLength(LENGTH);
	}
	/**
	 * コンストラクタ。
	 * @param id フィールドID。
	 */
	public FolderStoreFileField(final String id) {
		super(id);
		this.setLength(LENGTH);
	}
}
