/**
 * Deterministic content library.
 * zh  = caption revealed in results (interpretive, hidden during quiz)
 * alt = neutral description used during the quiz (accessible label / placeholder text)
 * en  = English instruction exported to AI. Weight-1 references use cautious wording.
 */
export interface OptContent { zh: string; alt?: string; en: string }

export const OPT: Record<string, Record<string, OptContent>> = {
  'ART-01': {
    A: { zh: '莫奈《睡莲》(1906)', alt: '池塘水面上漂着睡莲，笔触松散，蓝绿与淡紫交融，边界模糊、像隔着一层雾气', en: 'Responds to atmospheric, soft-edged landscape painting (Monet, Water Lilies). Soft edges and diffuse color may be drawn on as mood inspiration, not as a rule.' },
    B: { zh: '葛饰北斋《凯风快晴》（赤富士）', alt: '一座红色的山占据画面，蓝天中有成排的白云，平涂色块，轮廓清晰', en: 'Responds to flat-color, outlined landscape imagery (Hokusai, Red Fuji). Flat color fields with clear contours may be a useful reference.' },
    C: { zh: '弗里德里希《雾海上的旅人》', alt: '一个背影站在山崖顶端，俯瞰翻涌的雾海与远山，光线戏剧化', en: 'Responds to dramatic, sublime Romantic landscapes (Friedrich). Scale and drama may be used selectively for emotional emphasis.' },
    D: { zh: '塞尚《圣维克多山》', alt: '一座山与平原被分解成块面化的笔触，色块像拼起来的几何面', en: 'Responds to structured, geometric landscape painting (Cézanne). Underlying geometric structure may be a reference for composition.' },
  },
  'ART-02': {
    A: { zh: '维米尔《少女习作》', alt: '深色背景前，一位少女侧身回望，肩上披着浅色的布，柔和的光落在脸上，色彩安静', en: 'Appreciates quiet, softly lit realist portraiture (Vermeer, Study of a Young Woman). Calm lighting and a dark, restrained ground may inform imagery mood.' },
    B: { zh: '马蒂斯《戴帽子的女人》', alt: '一位女性的肖像，脸上和背景用了大胆、不写实的绿、橙、紫色块，笔触粗放', en: 'Appreciates expressive, non-naturalistic color in portraiture (Matisse, Fauvism). Bold color may be welcome in expressive contexts.' },
    C: { zh: '克里姆特《阿黛尔·布洛赫-鲍尔肖像一号》', alt: '人物几乎被金色装饰图案包围，满是眼睛形、螺旋形纹样，华丽繁复', en: 'Appreciates ornate, gilded, pattern-rich portraiture (Klimt). Ornament may be appreciated in art without implying ornate UI.' },
    D: { zh: '莫迪利亚尼《珍妮·赫布特尼肖像》', alt: '一位红发女子一手托腮，脸和脖子被拉长，形体简化，线条优雅', en: 'Appreciates simplified, elongated, elegant figurative forms (Modigliani). Simplification and graceful line may be referenced.' },
  },
  'ART-03': {
    A: { zh: '蒙德里安《红黄蓝构成》', alt: '白底上用粗黑线分割出矩形格子，其中几块填了红、黄、蓝纯色', en: 'Appreciates strict geometric abstraction (Mondrian, De Stijl). Grid-based structure and primary accents may be a reference.' },
    B: { zh: '康定斯基《构成第八号》', alt: '浅色背景上散布着圆、三角、直线和弧线，多彩而有节奏感', en: 'Appreciates dynamic geometric abstraction (Kandinsky). Rhythmic arrangements of simple shapes may be a reference.' },
    C: { zh: '罗斯科《橙与黄》', alt: '两大块边缘柔和、发光般的深红与暗紫色块上下叠放', en: 'Appreciates color-field painting (Rothko). Large, soft-edged color areas and contemplative mood may be a reference.' },
    D: { zh: '波洛克《秋韵》', alt: '大画面上布满交错的黑、白、棕色滴洒线条，没有中心', en: 'Appreciates gestural, all-over abstraction (Pollock). Energetic, unstructured mark-making may be appreciated in art.' },
  },
  'ART-04': {
    A: { zh: '夏尔丹 静物', alt: '暗色背景前的桌面上放着几件朴素的厨房器物，写实而安静', en: 'Appreciates quiet, realist still life of everyday objects (Chardin). Modest, realistic everyday subject matter may resonate.' },
    B: { zh: '马蒂斯《蓝桌布静物》', alt: '桌布上满是蓝色花纹，器物与图案交织，色彩浓烈、装饰感强', en: 'Appreciates decorative, pattern-rich still life (Matisse). Pattern and saturated color may be welcome in expressive contexts.' },
    C: { zh: '莫兰迪 瓶子静物', alt: '几只瓶罐紧挨着排列，灰粉、灰褐等低饱和色，构图极简', en: 'Appreciates muted, minimal still life (Morandi). Low-saturation palettes and quiet arrangements may be a reference.' },
    D: { zh: '沃霍尔《金宝汤罐头》', alt: '同一款罐头图像整齐重复排列，像商品货架，平面印刷感', en: 'Appreciates Pop Art repetition of everyday commercial imagery (Warhol). Repetition and graphic flatness may be referenced.' },
  },
  'ART-05': {
    A: { zh: '波提切利《春》', alt: '橘园中几位人物与花草，衣裙飘逸，充满神话与古典叙事感', en: 'Drawn to classical, narrative, botanical worlds (Botticelli). Narrative richness may be a reference for storytelling contexts.' },
    B: { zh: '弗拉戈纳尔《秋千》', alt: '繁茂的花园里一位女子荡着秋千，粉色裙摆飞扬，轻快而华丽', en: 'Drawn to playful, ornate, Rococo worlds (Fragonard). Lightness and ornament may be appreciated in art contexts.' },
    C: { zh: '阿诺德·勃克林《死亡之岛》(1880)', alt: '夜色里一座岩石小岛，柏树林立，一叶小舟悄悄靠近，神秘而安静', en: 'Drawn to mysterious, metaphysical, introspective spaces (Böcklin, Isle of the Dead). Stillness may inform mood.' },
    D: { zh: '卡米耶·柯罗《信》(约 1865)', alt: '昏暗房间里，一位女子坐在扶手椅上低头读信，安静内省', en: 'Drawn to quiet, introspective interiors (Corot, The Letter). Muted light and emptiness may inform calm, minimal moods.' },
  },
  'ART-06': {
    A: { zh: '阿尔布雷希特·丢勒《犀牛》(1515)', alt: '木刻版画里的犀牛，全身覆盖着细密的排线和花纹，像披着铠甲', en: 'Fascinated by detailed engraved line (Dürer). Fine, precise linework may be a reference for illustration.' },
    B: { zh: '奥布里·比亚兹莱《玫瑰丛前的长发女子》(1894)', alt: '黑白墨线画的长发女子，身后是一片蔷薇，线条曲折繁密', en: 'Fascinated by dense, flowing Art Nouveau line (Beardsley). Organic, ornamental line may be appreciated in art.' },
    C: { zh: '牧松周省《梅花》(15 世纪，日本)', alt: '一个淡墨的圆里，几笔画出一枝梅花，留白很多', en: 'Fascinated by sparse ink line with lots of empty space (Motsurin, Plum Blossoms). Economy and emptiness may be a reference.' },
    D: { zh: '葛饰北斋《北斋漫画》一页', alt: '一页速写：打伞的行人、挑担的人和马，线条轻松有趣', en: 'Fascinated by quick, playful sketching (Hokusai Manga). Whimsical linework may be a reference for playful contexts.' },
  },
  'ART-07': {
    A: { zh: '宁静与放松', en: 'Wants art to bring calm and relaxation.' },
    B: { zh: '想象与浪漫', en: 'Wants art to bring imagination and romance.' },
    C: { zh: '震撼与敬畏', en: 'Wants art to bring awe and the sublime.' },
    D: { zh: '好奇与探索', en: 'Wants art to spark curiosity and exploration.' },
    E: { zh: '幽默与惊喜', en: 'Wants art to bring humor and surprise.' },
    F: { zh: '怀旧与共鸣', en: 'Wants art to bring nostalgia and resonance.' },
    G: { zh: '纯粹视觉愉悦', en: 'Wants art to bring pure visual pleasure.' },
    H: { zh: '思考与反省', en: 'Wants art to prompt reflection.' },
  },
  'DES-01': {
    A: { zh: '路易十五式椅', alt: '雕花木框，弯曲的椅腿，软包坐垫，装饰繁复', en: 'Would choose an ornate, historical chair (Louis XV). Treat as appreciation of craft and ornament in objects, not a UI rule.' },
    B: { zh: '布劳耶 瓦西里椅', alt: '弯曲的镀铬钢管框架，皮革条带构成座面和靠背', en: 'Would choose a tubular-steel modernist chair (Breuer, Wassily). Industrial, structural clarity may resonate.' },
    C: { zh: '瓦格纳 Y 椅', alt: '浅色实木框架，Y 形靠背，纸绳编织座面，线条柔和', en: 'Would choose a Scandinavian wood chair (Wegner, Wishbone). Natural materials and soft craft may resonate.' },
    D: { zh: '彼得·夏尔 Bel Air 椅', alt: '像雕塑一样的椅子，由几块鲜艳的色块与几何形拼成，俏皮夸张', en: 'Would choose a playful Memphis-style chair (Peter Shire). Bold color and postmodern play may resonate.' },
  },
  'DES-02': {
    A: { zh: '穆夏 JOB 海报', alt: '一位女子的发丝卷曲成装饰图案，环绕着字母和花纹边框', en: 'Would stop for an Art Nouveau poster (Mucha). Ornate, flowing poster design may be appreciated in poster contexts.' },
    B: { zh: '穆勒-布罗克曼 贝多芬海报', alt: '黑底上一组不同粗细的白色弧形条带向一侧旋转展开，文字严格对齐', en: 'Would stop for a Swiss modernist poster (Müller-Brockmann). Grid discipline and typographic order may be a reference.' },
    C: { zh: '韦斯·威尔逊 演唱会海报', alt: '扭曲流动的手绘字母填满画面，配色强烈对撞，几乎难以阅读', en: 'Would stop for a psychedelic concert poster (Wes Wilson). Experimental lettering may be welcome in expressive poster contexts.' },
    D: { zh: '福田繁雄 视错觉海报', alt: '简洁的黑白图形，正负形互相嵌套，形成视觉错觉', en: 'Would stop for a conceptual, optical-illusion poster (Shigeo Fukuda). Clever, minimal visual ideas may be a reference.' },
  },
  'DES-03': {
    A: { zh: '萨伏伊别墅', alt: '白色方盒子建筑架在细柱上，长条横窗，简洁理性', en: 'Wants to experience modernist architecture (Villa Savoye). Rational, ordered space may resonate.' },
    B: { zh: '巴特罗之家', alt: '外墙起伏如波浪，彩色碎瓷片拼贴，阳台像骨骼或面具', en: 'Wants to experience organic, ornate architecture (Gaudí, Casa Batlló). Organic form may be appreciated.' },
    C: { zh: '光之教堂', alt: '昏暗的清水混凝土空间，墙上一道竖直的光缝', en: 'Wants to experience minimal, light-centered architecture (Ando, Church of Light). Restraint and light may resonate.' },
    D: { zh: '毕尔巴鄂古根海姆博物馆', alt: '弯曲翻卷的金属表面，雕塑般的建筑体量，反射着天光', en: 'Wants to experience sculptural, metallic architecture (Gehry, Guggenheim Bilbao). Sculptural boldness may resonate.' },
  },
  'DES-04': {
    A: { zh: '花卉装饰边框封面', en: 'Would buy a cover with a decorative floral border. Ornament may be welcome on book and editorial objects.' },
    B: { zh: '经典文字排版封面', en: 'Would buy a classic typographic cover. Restrained, type-led editorial design may be a reference.' },
    C: { zh: '抽象几何封面', en: 'Would buy an abstract geometric cover. Geometric graphic composition may be a reference for editorial work.' },
    D: { zh: '解构字体封面', en: 'Would buy a deconstructed-typography cover. Experimental type may be welcome in editorial contexts.' },
  },
  'DES-05': {
    A: { zh: 'Braun T3 收音机', alt: '小巧的白色方形收音机，圆形旋钮，规整的圆孔扬声器格栅', en: 'Wants everyday objects like the Braun T3: minimal, functional, ordered. Clean functional form may be a reference.' },
    B: { zh: 'Alessi 9093 水壶', alt: '圆润的金属水壶，壶嘴上有一个红色小哨子，俏皮', en: 'Wants everyday objects like the Alessi 9093 kettle: playful postmodern details on functional form.' },
    C: { zh: '手工陶瓷茶壶', alt: '粗糙质朴的陶土茶壶，表面有手工痕迹，形状不完全对称', en: 'Wants everyday objects like a handmade rustic teapot: craft, natural material, visible making.' },
    D: { zh: '新艺术运动银茶具', alt: '一套银色茶具，把手和壶身有流动的花叶装饰', en: 'Wants everyday objects like an Art Nouveau silver tea service: ornate, historical refinement.' },
  },
  'DES-06': {
    A: { zh: '尽可能简单', en: 'Endorses the principle: as simple as possible.' },
    B: { zh: '让日常更有趣', en: 'Endorses the principle: make everyday life more playful.' },
    C: { zh: '尊重材料与工艺', en: 'Endorses the principle: respect materials and craft.' },
    D: { zh: '表达情感与个性', en: 'Endorses the principle: express emotion and personality.' },
    E: { zh: '挑战惯例', en: 'Endorses the principle: challenge convention.' },
    F: { zh: '让复杂信息清晰', en: 'Endorses the principle: make complex information clear.' },
  },
  'COLOR-01': {
    A: { zh: '低饱和', alt: '同一组形状，低彩度配色', en: 'Prefers low-chroma color in a controlled comparison (same shapes and lightness).' },
    B: { zh: '中等饱和', alt: '同一组形状，中等彩度配色', en: 'Prefers medium-chroma color in a controlled comparison (same shapes and lightness).' },
    C: { zh: '高饱和', alt: '同一组形状，高彩度配色', en: 'Prefers high-chroma color in a controlled comparison (same shapes and lightness).' },
  },
  'COLOR-02': {
    A: { zh: '暖调大地色', alt: '色组 A', en: 'Finds a warm earth palette comfortable: #E9E0D1 #C5AD92 #9D7863 #665044.' },
    B: { zh: '冷调灰蓝', alt: '色组 B', en: 'Finds a cool grey-blue palette comfortable: #E0E8EE #A6BBCD #718FA9 #3D586E.' },
    C: { zh: '中性灰', alt: '色组 C', en: 'Finds a neutral grey palette comfortable: #ECECE5 #C5C7BE #81857F #383C3B.' },
    D: { zh: '柔和多色', alt: '色组 D', en: 'Finds a soft multicolor pastel palette comfortable: #EFE4DF #C0B3D4 #8BA7BC #D4A08F.' },
  },
  'COLOR-03': {
    A: { zh: '低对比', alt: '浅底配浅灰绿', en: 'Prefers low decorative contrast: #929D91 on #E4E5DC. Keep text contrast accessible regardless.' },
    B: { zh: '中对比', alt: '浅底配中灰绿', en: 'Prefers medium decorative contrast: #536F60 on #E4E5DC.' },
    C: { zh: '高对比', alt: '浅底配深墨绿', en: 'Prefers high decorative contrast: #172B23 on #E4E5DC.' },
  },
  'COLOR-04': {
    A: { zh: '单色系', alt: '配色 A', en: 'Prefers monochromatic harmony (blue family: #D7E1EA #9AB0C9 #527DA8 #294C70).' },
    B: { zh: '邻近色', alt: '配色 B', en: 'Prefers analogous harmony (green-teal: #D7E4C7 #97BAA3 #649D9A #427F89).' },
    C: { zh: '互补色', alt: '配色 C', en: 'Prefers complementary harmony on neutral (#E7E3D9 with #2856A3 and #DA834C, ink #252525).' },
    D: { zh: '多色撞色', alt: '配色 D', en: 'Prefers multicolor primary-style harmony (#F1CF53 #CE4945 #3766B4 on #ECE8DE).' },
  },
  'COLOR-06': {
    A: { zh: '纯白基调 #FAFAFA', alt: '界面 A', en: 'Likes a near-white UI surface (#FAFAFA).' },
    B: { zh: '暖米色基调 #F1EBDD', alt: '界面 B', en: 'Likes a warm cream UI surface (#F1EBDD).' },
    C: { zh: '深色基调 #242628', alt: '界面 C', en: 'Likes a dark UI surface (#242628).' },
    D: { zh: '冷灰蓝基调 #DFE7EF', alt: '界面 D', en: 'Likes a cool tinted UI surface (#DFE7EF).' },
  },
  'COMP-01': {
    A: { zh: '居中对称构图', alt: '构图 A', en: 'Prefers centered, symmetrical composition.' },
    B: { zh: '偏移平衡构图', alt: '构图 B', en: 'Prefers offset, asymmetrically balanced composition.' },
  },
  'COMP-03': {
    A: { zh: '标本网格', alt: '组织方式 A', en: 'Prefers information organized as a specimen/catalog grid.' },
    B: { zh: '杂志编排', alt: '组织方式 B', en: 'Prefers information organized as an editorial magazine layout.' },
    C: { zh: '剪贴簿拼贴', alt: '组织方式 C', en: 'Prefers information organized as a collage/scrapbook.' },
    D: { zh: '单栏长文', alt: '组织方式 D', en: 'Prefers information organized as a single-column long-form article.' },
  },
  'COMP-04': {
    A: { zh: '强层级：大标题小副标', alt: '层级 A', en: 'Prefers strong hierarchy: very large title, small subtitle.' },
    B: { zh: '温和层级', alt: '层级 B', en: 'Prefers balanced hierarchy: moderate size contrast between levels.' },
  },
  'COMP-05': {
    A: { zh: '严格网格', alt: '排版 A', en: 'Prefers strict grid alignment.' },
    B: { zh: '灵活网格', alt: '排版 B', en: 'Prefers a flexible grid with occasional breaks.' },
    C: { zh: '自由排版', alt: '排版 C', en: 'Accepts freeform layout.' },
  },
  'TYPE-01': {
    A: { zh: '衬线体菜单', alt: '同一份咖啡馆菜单，用老派衬线字排，像法式小馆', en: 'Prefers serif display type: classic, bookish.' },
    B: { zh: '无衬线体菜单', alt: '同一份菜单，用干净的无衬线字排，留白多', en: 'Prefers sans-serif display type: clean, modern.' },
    C: { zh: '等宽字体菜单', alt: '同一份菜单，排得像一张收银小票', en: 'Prefers monospace display type: technical, receipt-like.' },
    D: { zh: '手写粉笔板菜单', alt: '同一份菜单，用粉笔手写在黑板上', en: 'Prefers handwritten display type: warm, casual.' },
  },

  'TYPE-02': {
    A: { zh: '衬线标题 + 无衬线正文', alt: '搭配 A', en: 'Prefers serif headings with sans-serif body.' },
    B: { zh: '无衬线 + 无衬线', alt: '搭配 B', en: 'Prefers sans-serif headings with sans-serif body.' },
    C: { zh: '衬线 + 衬线', alt: '搭配 C', en: 'Prefers serif headings with serif body.' },
    D: { zh: '无衬线 + 等宽', alt: '搭配 D', en: 'Prefers sans-serif headings with monospace accents/body.' },
  },
  'TYPE-03': {
    A: { zh: '细（300）', alt: '字重 A', en: 'Prefers light text weight (300) for display type in the specimen.' },
    B: { zh: '中（500）', alt: '字重 B', en: 'Prefers medium text weight (500) for display type in the specimen.' },
    C: { zh: '粗（900）', alt: '字重 C', en: 'Prefers heavy text weight (900) for display type in the specimen.' },
  },
  'TYPE-04': {
    A: { zh: '规整的文字', alt: '文字处理 A', en: 'May prefer regular, aligned typography over type-as-image.' },
    B: { zh: '表现性大字', alt: '文字处理 B', en: 'May welcome oversized, mixed expressive type as a design element.' },
  },
  'IMG-01': {
    A: { zh: '编辑摄影', alt: '苹果 A', en: 'Prefers editorial photography to present a subject.' },
    B: { zh: '植物学插画', alt: '苹果 B', en: 'Prefers botanical illustration to present a subject.' },
    C: { zh: '手绘油画', alt: '苹果 C', en: 'Prefers loose, painterly hand-made imagery to present a subject.' },
    D: { zh: '几何矢量', alt: '苹果 D', en: 'Prefers geometric vector imagery to present a subject.' },
  },
  'IMG-02': {
    A: { zh: '强烈日光', alt: '花瓶 A', en: 'May prefer hard sunlight with strong shadows in photography.' },
    B: { zh: '柔和漫射光', alt: '花瓶 B', en: 'May prefer soft, diffused light in photography.' },
    C: { zh: '胶片质感', alt: '花瓶 C', en: 'May prefer analog film look with grain in photography.' },
    D: { zh: '干净棚拍', alt: '花瓶 D', en: 'May prefer clean studio photography.' },
  },
  'IMG-03': {
    A: { zh: '连续墨线', alt: '咖啡杯 A', en: 'Prefers continuous ink-line illustration.' },
    B: { zh: '彩色铅笔', alt: '咖啡杯 B', en: 'Prefers colored-pencil illustration.' },
    C: { zh: '几何矢量', alt: '咖啡杯 C', en: 'Prefers geometric vector illustration.' },
    D: { zh: '精细排线', alt: '咖啡杯 D', en: 'Prefers detailed cross-hatched illustration.' },
  },
  'IMG-04': {
    A: { zh: '大图主导', alt: '版式 A', en: 'May prefer image-led layouts where imagery dominates.' },
    B: { zh: '目录式小图', alt: '版式 B', en: 'May prefer catalog-style layouts with many smaller images.' },
    C: { zh: '文字主导', alt: '版式 C', en: 'May prefer text-led layouts with minimal imagery.' },
    D: { zh: '拼贴', alt: '版式 D', en: 'May prefer collage-style image placement.' },
  },
  'IMG-05': {
    A: { zh: '写实摄影', alt: '橙子 A', en: 'Prefers realistic, photographic imagery.' },
    B: { zh: '风格化水粉', alt: '橙子 B', en: 'Prefers stylized, painterly illustration.' },
    C: { zh: '概念图形', alt: '橙子 C', en: 'Prefers abstract, conceptual graphics.' },
  },
  'FORM-01': {
    A: { zh: '书本形香盒 (19 世纪，日本)', alt: '一只做成几册线装书叠在一起的漆盒，方方正正，边角利落', en: 'Prefers angular, square geometry.' },
    B: { zh: '小狗根付 (19 世纪，日本)', alt: '一只圆滚滚、坐着的木雕小狗，掌心大小', en: 'Prefers rounded, soft forms.' },
    C: { zh: '荷叶青蛙根付 (18 世纪，日本)', alt: '一只青蛙趴在卷起的荷叶上，线条顺着叶子流动', en: 'Prefers organic, flowing forms.' },
    D: { zh: '三只叠罐形香盒 (18 世纪，日本)', alt: '一只做成三个罐子错落叠在一起的金漆盒，形状不规则', en: 'Prefers irregular, playful forms.' },
  },


  'FORM-02': {
    A: { zh: '拉丝金属', alt: '材质 A', en: 'May like brushed-steel visual texture.' },
    B: { zh: '手工纸', alt: '材质 B', en: 'May like handmade-paper visual texture.' },
    C: { zh: '磨砂玻璃', alt: '材质 C', en: 'May like frosted-glass visual texture.' },
    D: { zh: '橡木纹', alt: '材质 D', en: 'May like oak-grain visual texture.' },
    E: { zh: '哑光塑料', alt: '材质 E', en: 'May like matte-plastic visual texture.' },
    F: { zh: '素烧陶土', alt: '材质 F', en: 'May like unglazed-clay visual texture.' },
  },
  'FORM-04': {
    A: { zh: '无装饰', alt: '装饰 A', en: 'Prefers no ornamentation.' },
    B: { zh: '克制的装饰', alt: '装饰 B', en: 'Prefers restrained ornamental detail.' },
    C: { zh: '丰富装饰', alt: '装饰 C', en: 'Prefers rich ornamentation.' },
  },
  'UI-03': {
    A: { zh: '细线图标', alt: '图标 A', en: 'Prefers thin-outline icons.' },
    B: { zh: '实心图标', alt: '图标 B', en: 'Prefers solid/filled icons.' },
    C: { zh: '手绘图标', alt: '图标 C', en: 'Prefers hand-drawn icons.' },
    D: { zh: '粗线图标', alt: '图标 D', en: 'Prefers bold-outline icons.' },
  },
  'UI-04': {
    A: { zh: '顶部导航', alt: '导航 A', en: 'May prefer a top navigation bar.' },
    B: { zh: '侧边栏', alt: '导航 B', en: 'May prefer a sidebar navigation.' },
    C: { zh: '悬浮胶囊导航', alt: '导航 C', en: 'May prefer a floating pill navigation.' },
    D: { zh: '紧凑菜单', alt: '导航 D', en: 'May prefer a compact menu button.' },
  },
  'UI-05': {
    A: { zh: '留白分隔', alt: '分隔 A', en: 'Prefers separating sections with whitespace alone.' },
    B: { zh: '细线分隔', alt: '分隔 B', en: 'Prefers separating sections with divider lines.' },
    C: { zh: '卡片容器', alt: '分隔 C', en: 'Prefers separating sections with card containers.' },
    D: { zh: '色块底面', alt: '分隔 D', en: 'Prefers separating sections with tinted surface color.' },
  },
  'UI-06': {
    A: { zh: '即时无动画', alt: '动效 A', en: 'Prefers instant state changes with no motion.' },
    B: { zh: '220ms 轻微淡入位移', alt: '动效 B', en: 'Prefers subtle motion: ~220ms fade with a short translate.' },
    C: { zh: '600ms 柔和过渡', alt: '动效 C', en: 'Prefers smooth motion: ~600ms gentle transitions.' },
    D: { zh: '850ms 表现性过渡', alt: '动效 D', en: 'Prefers playful, expressive motion: ~850ms transitions.' },
  },
  'PHIL-01': {
    A: { zh: '美本身就有价值', en: 'Holds that beauty has value in itself, even at some cost to function.' },
    B: { zh: '不好用就不是好的椅子设计', en: 'Holds that a design that does not function is not good design: function first.' },
    C: { zh: '艺术品和家具应分别评价', en: 'Evaluates aesthetic value and functional value separately.' },
  },
  'PHIL-02': {
    A: { zh: '不会，外观一样美', en: 'Judges aesthetic value by appearance, independent of how it was made.' },
    B: { zh: '会，制作过程也是欣赏的一部分', en: 'Considers the making process part of aesthetic value; craft and authenticity matter.' },
    C: { zh: '外观美不变，整体评价改变', en: 'Keeps visual beauty and overall evaluation (including authenticity) separate.' },
  },
  'PHIL-03': {
    A: { zh: '故事也是美的一部分', en: 'Considers context and story part of beauty.' },
    B: { zh: '意义增加，视觉美没变', en: 'Separates added meaning from visual beauty.' },
    C: { zh: '视觉与意义难以分开', en: 'Finds visual form and meaning hard to separate.' },
  },
  'PHIL-04': {
    A: { zh: '挑战就是魅力', en: 'Finds challenging, uncomfortable design compelling.' },
    B: { zh: '更希望愉悦舒适', en: 'Prefers design that feels pleasant and comfortable.' },
    C: { zh: '欣赏但不一定使用', en: 'Can appreciate challenging design without wanting to use it.' },
  },
  'PHIL-05': {
    A: { zh: '不完美更有生命力', en: 'Finds imperfection and visible handwork lively.' },
    B: { zh: '更欣赏精准形式', en: 'Prefers precise, exact form.' },
    C: { zh: '有意的细节可以美，但粗糙不等于美', en: 'Accepts intentional imperfection but not roughness for its own sake.' },
  },
  'PHIL-06': {
    A: { zh: '保持现状', en: 'For a familiar, working design: keep it as is.' },
    B: { zh: '结构不变，加入独特细节', en: 'For a familiar, working design: keep the structure, add distinctive details (subtle innovation).' },
    C: { zh: '探索鲜明个性的表达', en: 'For a familiar, working design: explore a distinctly expressive direction.' },
  },
  'NEG-01': {
    A: { zh: '渐变玻璃风 SaaS 网站', alt: '网站 A', en: 'Loses interest in gradient-glass SaaS-style websites.' },
    B: { zh: '企业图库照片网站', alt: '网站 B', en: 'Loses interest in corporate stock-photo websites.' },
    C: { zh: '华丽黑金网站', alt: '网站 C', en: 'Loses interest in ornate black-and-gold websites.' },
    D: { zh: '极端极简网站', alt: '网站 D', en: 'Loses interest in extremely minimal websites.' },
    E: { zh: '高密度实验网站', alt: '网站 E', en: 'Loses interest in dense experimental websites.' },
    F: { zh: '粉嫩泡泡风网站', alt: '网站 F', en: 'Loses interest in pastel, bubbly websites.' },
  },
  'NEG-02': {
    A: { zh: '过多渐变', en: 'Avoid excessive gradients by default.' },
    B: { zh: '过多圆角', en: 'Avoid excessive corner rounding by default.' },
    C: { zh: '卡片过多', en: 'Avoid card-heavy layouts by default.' },
    D: { zh: '过度阴影', en: 'Avoid heavy drop shadows by default.' },
    E: { zh: '字体没有个性', en: 'Avoid generic, characterless font choices by default.' },
    F: { zh: '过于鲜艳', en: 'Avoid over-saturated color by default.' },
    G: { zh: '过于灰暗', en: 'Avoid overly muted, greyed-out color by default.' },
    H: { zh: '装饰过多', en: 'Avoid excessive ornament by default.' },
    I: { zh: '缺少细节', en: 'Avoid designs that are too sparse or lack detail.' },
    J: { zh: '过于模板化', en: 'Avoid template-like, generic layouts by default.' },
    K: { zh: '过于混乱', en: 'Avoid chaotic, disorganized layouts by default.' },
    L: { zh: '无意义动画', en: 'Avoid gratuitous animation by default.' },
    M: { zh: '不自然图片', en: 'Avoid unnatural-looking imagery by default.' },
    N: { zh: '过度复古', en: 'Avoid excessive retro styling by default.' },
    O: { zh: '过度科技化', en: 'Avoid excessive tech/futuristic styling by default.' },
  },
  'CTX-01': {
    A: { zh: '个人杂志', alt: '个人网站 A', en: 'For a personal website: a personal magazine feel.' },
    B: { zh: '创意实验室', alt: '个人网站 B', en: 'For a personal website: an experimental creative lab feel.' },
    C: { zh: '干净作品档案', alt: '个人网站 C', en: 'For a personal website: a clean portfolio archive.' },
    D: { zh: '氛围感个人世界', alt: '个人网站 D', en: 'For a personal website: an atmospheric personal world.' },
  },
  'CTX-02': {
    A: { zh: '极简列表', alt: '工具 A', en: 'For a daily utility app: a minimal list interface.' },
    B: { zh: '温暖编辑感列表', alt: '工具 B', en: 'For a daily utility app: a warm, editorial list.' },
    C: { zh: '柔和组件界面', alt: '工具 C', en: 'For a daily utility app: a soft, component-based interface.' },
    D: { zh: '深色专业界面', alt: '工具 D', en: 'For a daily utility app: a dark, professional interface.' },
  },
  'CTX-03': {
    A: { zh: '网格信息型', alt: '同一页演示：大数字、网格、少量文字', en: 'For presentations: Swiss-style information design.' },
    B: { zh: '杂志叙事型', alt: '同一页演示：一张配图加一句引语，像杂志', en: 'For presentations: magazine-style narrative.' },
    C: { zh: '明亮活泼型', alt: '同一页演示：明亮的颜色、圆润的形状', en: 'For presentations: playful, bright and friendly.' },
    D: { zh: '电影感摄影型', alt: '同一页演示：满屏照片，压暗，一行字', en: 'For presentations: cinematic photography.' },
  },

};

/** Neutral description for the matrix reference and playground controls */
export const ART08_ALT = '一块布满对称花鸟图案的纺织品，深蓝底色上有花卉、藤蔓、草莓与小鸟';
export const ART08_REF = { title: 'William Morris, Strawberry Thief (textile, 1883)', zh: '威廉·莫里斯《草莓小偷》' };

export const MATRIX_ROWS_ZH: Record<string, string> = {
  art: '作为艺术欣赏', daily_objects: '用在日常物品上', website: '用在网站上',
  gradients: '渐变', large_radius: '大圆角', decorative_illustration: '装饰性插画',
  strong_color_contrast: '强烈色彩对比', experimental_layout: '实验性版式', complex_motion: '复杂动效',
};
export const MATRIX_CHOICES_ZH: Record<string, string> = {
  dislike: '不喜欢', neutral: '一般', like: '喜欢',
  never: '绝不', avoid: '尽量避免', conditional: '看情况', like_: '喜欢',
};

export const CONTROL_ZH: Record<string, string> = {
  'color.accent_color': '强调色',
  'color.accent_ratio_percent': '强调色面积',
  'layout.whitespace_preference': '留白程度',
  'typography.body_font': '正文字体',
  'typography.font_size_px': '字号',
  'typography.line_height': '行高',
  'material.texture_intensity': '肌理强度',
  'components.button.variant': '按钮样式',
  'components.button.radius_px': '圆角',
  'components.button.height_px': '高度',
  'components.button.arrow': '箭头',
  'components.card.surface': '卡片表面',
  'components.card.radius_px': '圆角',
  'components.card.padding_px': '内边距',
  'contexts.personal_website.expression_intensity': '个人网站',
  'contexts.utility_app.expression_intensity': '每日工具',
  'contexts.presentation.expression_intensity': '演示文稿',
  'contexts.social_poster.expression_intensity': '社交海报',
};
export const VALUE_ZH: Record<string, string> = {
  filled: '实心', outline: '描边', text: '纯文字', flat: '平面', border: '描边', shadow: '阴影',
  true: '有', false: '无', Georgia: '衬线（Georgia 类）', Arial: '无衬线（Arial 类）',
};

/** Domain grouping for report + guide sections */
export const DOMAINS: { key: string; zh: string; en: string; prefixes: string[] }[] = [
  { key: 'identity_and_art', zh: '艺术亲和', en: 'Identity and artistic affinities', prefixes: ['art.', 'design.'] },
  { key: 'color', zh: '色彩', en: 'Color system', prefixes: ['color.'] },
  { key: 'layout', zh: '版式与构图', en: 'Layout and composition', prefixes: ['layout.'] },
  { key: 'typography', zh: '字体', en: 'Typography', prefixes: ['typography.'] },
  { key: 'imagery', zh: '图像与插画', en: 'Imagery and illustration', prefixes: ['imagery.', 'illustration.'] },
  { key: 'form_material', zh: '形态与材质', en: 'Form and materials', prefixes: ['form.', 'material.'] },
  { key: 'ui_motion', zh: '界面组件与动效', en: 'UI components and motion', prefixes: ['components.', 'motion.'] },
  { key: 'philosophy', zh: '审美观念', en: 'Aesthetic philosophy and decision priorities', prefixes: ['philosophy.'] },
  { key: 'boundaries', zh: '边界与禁区', en: 'Boundaries and exceptions', prefixes: ['boundaries.'] },
  { key: 'contexts', zh: '场景偏好', en: 'Context-specific guidance', prefixes: ['contexts.'] },
];

export const FIELD_ZH: Record<string, string> = {
  'art.abstract': '抽象艺术', 'art.emotional_goals': '希望艺术带来', 'art.everyday': '日常题材', 'art.landscape': '风景画',
  'art.line': '线条', 'art.pattern_context': '图案的使用场景', 'art.portrait': '肖像', 'art.world': '艺术世界',
  'boundaries.avoid_features': 'AI 默认避免', 'boundaries.disliked_references': '让你失去兴趣的网站', 'boundaries.strictness': '禁区严格度',
  'color.accent': '强调色', 'color.harmony': '配色关系', 'color.palette_affinity': '舒适色组', 'color.saturation': '色彩浓度',
  'color.surface_preference': '界面基调', 'color.visual_contrast': '装饰对比',
  'components.button': '按钮', 'components.card': '卡片', 'components.icon.style': '图标', 'components.navigation.preference': '导航',
  'components.separation_style': '分隔方式', 'contexts.expression_intensity': '个性表达强度', 'contexts.personal_website': '个人网站',
  'contexts.presentation': '演示文稿', 'contexts.utility_app': '每日工具', 'design.architecture': '建筑', 'design.book': '书籍封面',
  'design.furniture': '椅子', 'design.objects': '日常物品', 'design.poster': '海报', 'form.geometry': '形态', 'form.ornamentation': '装饰程度',
  'illustration.technique': '插画技法', 'imagery.abstraction_level': '图像写实度', 'imagery.lighting': '摄影光线', 'imagery.medium': '视觉媒介',
  'imagery.placement': '图片角色', 'layout.composition': '构图', 'layout.grid_strictness': '网格自由度', 'layout.hierarchy': '视觉层级',
  'layout.information_style': '信息组织', 'layout.whitespace': '留白', 'material.affinities': '材质', 'material.texture': '表面肌理',
  'motion.preference': '交互动画', 'philosophy.authenticity': '真实性', 'philosophy.design_principles': '设计理念',
  'philosophy.function_vs_beauty': '功能与美', 'philosophy.imperfection': '不完美', 'philosophy.meaning': '意义与美',
  'philosophy.originality': '原创性', 'philosophy.pleasure_vs_interest': '愉悦与挑战', 'typography.display_category': '标题字体',
  'typography.expressiveness': '文字表现力', 'typography.pairing': '字体搭配', 'typography.reading': '阅读节奏', 'typography.weight': '字重',
};

export const ARCHETYPE_ZH: Record<string, { zh: string; blurb: string }> = {
  'The Rationalist': { zh: '理性主义者', blurb: '你反复被秩序、结构与几何的清晰感吸引。' },
  'The Poet': { zh: '诗人', blurb: '你反复被氛围、柔光与可以沉思的画面吸引。' },
  'The Rebel': { zh: '反叛者', blurb: '你反复选择实验性、打破惯例的表达。' },
  'The Collector': { zh: '收藏家', blurb: '你反复被历史感、版画线条与古典气质吸引。' },
  'The Purist': { zh: '纯粹主义者', blurb: '你反复选择克制、留白与不加装饰的形式。' },
  'The Naturalist': { zh: '自然主义者', blurb: '你反复被自然材质、有机形态与手工痕迹吸引。' },
  'The Maximalist': { zh: '繁复主义者', blurb: '你反复被层叠、装饰与丰富的图案吸引。' },
  'The Futurist': { zh: '未来主义者', blurb: '你反复被金属、玻璃与雕塑感的工业形态吸引。' },
};

/** Avoid-tag → which preferences it could conflict with (field, predicate). */
export const CONFLICT_RULES: { avoid: string; field: string; test: (v: any) => boolean; zh: string }[] = [
  { avoid: 'NEG-02:B', field: 'components.button.radius_px', test: (v) => typeof v === 'number' && v >= 20, zh: '你希望 AI 避免"过多圆角"，但你设计的按钮圆角较大' },
  { avoid: 'NEG-02:B', field: 'components.card.radius_px', test: (v) => typeof v === 'number' && v >= 24, zh: '你希望 AI 避免"过多圆角"，但你设计的卡片圆角较大' },
  { avoid: 'NEG-02:D', field: 'components.card.surface', test: (v) => v === 'shadow', zh: '你希望 AI 避免"过度阴影"，但你选择了带阴影的卡片' },
  { avoid: 'NEG-02:F', field: 'color.saturation', test: (v) => v === 'C', zh: '你希望 AI 避免"过于鲜艳"，但在色彩浓度题选了高饱和' },
  { avoid: 'NEG-02:G', field: 'color.saturation', test: (v) => v === 'A', zh: '你希望 AI 避免"过于灰暗"，但在色彩浓度题选了低饱和' },
  { avoid: 'NEG-02:C', field: 'components.separation_style', test: (v) => v === 'C', zh: '你希望 AI 避免"卡片过多"，但在分隔方式题选了卡片容器' },
  { avoid: 'NEG-02:H', field: 'form.ornamentation', test: (v) => v === 'C', zh: '你希望 AI 避免"装饰过多"，但在装饰程度题选了丰富装饰' },
  { avoid: 'NEG-02:L', field: 'motion.preference', test: (v) => v === 'D', zh: '你希望 AI 避免"无意义动画"，但偏好表现性动效' },
  { avoid: 'NEG-02:I', field: 'form.ornamentation', test: (v) => v === 'A', zh: '你希望 AI 避免"缺少细节"，但在装饰程度题选了无装饰' },
];

/** Part 1 ("展厅") wording: ask what you'd linger on, not what is being measured. Part 2 keeps the bank's explicit wording. */
export const QTEXT: Record<string, string> = {
  'ART-02': '哪一幅肖像你会多看一会儿？',
  'ART-03': '哪一幅你会多看一会儿？',
  'ART-04': '哪一幅画里的日子，你最想走进去？',
  'ART-06': '哪一张你最想带回家？',
  'DES-05': '这几件东西，你最想每天用哪一件？',
  'COLOR-01': '哪一幅你看着最舒服？',
  'COLOR-02': '同一个页面，哪几种配色你看着最舒服？',
  'COLOR-03': '哪一张你最想贴在墙上？',
  'COLOR-04': '哪一张你看着最顺眼？',
  'COLOR-06': '你会愿意每天打开哪几个页面？',
  'COMP-03': '哪个页面你最愿意往下翻？',
  'COMP-04': '哪一页你一眼就想读？',
  'COMP-05': '哪一张你最想多看一会儿？',
  'TYPE-01': '哪一家店你最想推门进去？',
  'TYPE-02': '哪一段你最想读下去？',
  'TYPE-03': '哪一张最先抓住你？',
  'TYPE-04': '哪一张你最想贴在墙上？',
  'IMG-02': '同一只白瓷罐，你最喜欢哪一张照片？',
  'IMG-03': '同一只杯子，你最想收藏哪一张？',
  'IMG-04': '哪个页面你最想点进去？',
  'IMG-05': '同一个橙子，你最喜欢哪一张？',
  'FORM-01': '哪一个小东西你最想拿在手里？',
  'FORM-02': '你想摸一摸哪几块？',
  'FORM-04': '哪一张茶叶标签你最想带回家？',
  'UI-03': '哪一组你看着最顺眼？',
  'UI-04': '哪个页面你更想多待一会儿？',
  'UI-05': '哪个页面读起来最舒服？',
  'UI-06': '哪一种动起来的感觉你最喜欢？',
};
export const qText = (id: string, fallback: string) => QTEXT[id] ?? fallback;

// ── round 3 image questions ──
Object.assign(OPT, {
  'ART-09': {
    A: { zh: '玛格丽塔·哈弗曼《一瓶花》(1716)', alt: '深色背景前一大瓶繁茂的花，层层叠叠，花瓣和昆虫都画得极细', en: 'Responds to lavish, detailed, classical abundance.' },
    B: { zh: '拉斐尔·皮尔《蛋糕静物》(1818)', alt: '桌上只有一盘蛋糕和几颗果子、一只玻璃杯，背景空着，很安静', en: 'Responds to restraint: few objects, quiet space.' },
    C: { zh: '文森特·梵高《向日葵》(1887)', alt: '两朵剪下的向日葵躺在蓝色背景上，笔触厚重，颜色浓烈', en: 'Responds to saturated colour and gestural, expressive brushwork.' },
    D: { zh: '奥迪隆·雷东《花瓶（粉色背景）》(约 1906)', alt: '粉色雾气般的背景里一瓶花，边缘柔和，像梦里的颜色', en: 'Responds to soft, dreamlike atmosphere.' },
  },
  'COMP-06': {
    A: { zh: '经典双栏内页', alt: '大标题、首字下沉、两栏正文，右页一张配图', en: 'Editorial reading layout: classic columns, clear hierarchy.' },
    B: { zh: '大图开篇内页', alt: '上半页一张大图，标题和三栏正文在下面', en: 'Image-led pages: a big opening picture, text after it.' },
    C: { zh: '单栏留白内页', alt: '一窄栏正文居中，四周留白很多，配图小小地插在中间', en: 'Text-led, airy single column with generous margins.' },
    D: { zh: '大标题不对称内页', alt: '左边一个很大的标题，右边是图片和正文，左右不对称', en: 'Bold oversized headline in an asymmetric layout.' },
  },

  'ART-10': {
    A: { zh: '威廉·哈默修伊《月光，斯特兰德街 30 号》(1900–06)', alt: '空房间里一扇门、一扇窗，地板上落着淡淡的光，几乎没有东西', en: 'Responds to empty, quiet, introspective space.' },
    B: { zh: '约翰内斯·维米尔《持水罐的少女》(约 1662)', alt: '窗边柔和的光照在少女和桌上的器物上，色调安静', en: 'Responds to soft window light and classical harmony.' },
    C: { zh: '佚名《客厅内景》(1838)', alt: '蓝色墙面的客厅，家具、挂画、摆设很多，处处是细节', en: 'Responds to richly furnished, detailed interiors.' },
    D: { zh: '文森特·梵高《卧室》', alt: '黄色的床、蓝色的墙，颜色很冲，透视有点歪', en: 'Responds to bold flat colour and expressive distortion.' },
  },
  'ART-11': {
    A: { zh: '古斯塔夫·卡耶博特《巴黎街道，雨天》(1877)', alt: '雨天的巴黎路口，打伞的行人，透视和构图非常严整', en: 'Responds to ordered, precise, realistic composition.' },
    B: { zh: '卡米耶·毕沙罗《冬日清晨的蒙马特大街》(1897)', alt: '从高处看一条林荫大道，灰蒙蒙的冬日，笔触松散', en: 'Responds to hazy, atmospheric, impressionist light.' },
    C: { zh: '歌川广重《骏河町》(约 1836)', alt: '木刻版画里的江户街道，两侧商铺，远处是富士山，平涂色块', en: 'Responds to flat colour, outline and calm harmony.' },
    D: { zh: '翁贝托·博乔尼《城市的兴起》(1910)', alt: '人和马的形体在旋转的红蓝色块里冲撞，充满速度感', en: 'Responds to dynamic, saturated, expressive energy.' },
  },
  'COMP-07': {
    A: { zh: '《青年》(Jugend) 杂志封面 (1896)', alt: '满版新艺术风格插画，藤蔓、花和装饰字体缠在一起', en: 'Responds to ornate Art Nouveau pattern and decorative lettering.' },
    B: { zh: '《纽约客》创刊号封面 (1925)', alt: '一位戴礼帽的绅士拿单片眼镜看蝴蝶，干净的插画加经典刊头', en: 'Responds to classic, witty illustrated editorial covers.' },
    C: { zh: '库尔特·施维特斯《Merz》第 1 期 (1923)', alt: '牛皮纸色封面上只有粗黑大字和几个几何符号', en: 'Responds to experimental, type-only, structured covers.' },
  },
  'DES-07': {
    A: { zh: '塞夫勒瓷杯碟 (1794)', alt: '一套彩绘描金的瓷杯和碟子，花纹繁复，颜色热闹', en: 'Responds to ornate, decorated objects.' },
    B: { zh: '猫头鹰玻璃水壶 (约 1879)', alt: '一只做成猫头鹰样子的彩绘玻璃水壶，有点俏皮', en: 'Responds to playful, characterful objects.' },
    C: { zh: '德雷瑟旅行茶具 (约 1879)', alt: '一套银色的小茶具，壶、杯、罐都是干净的几何形', en: 'Responds to geometric, metallic, industrial objects.' },
    D: { zh: '定窑白瓷碗 (12–13 世纪，中国)', alt: '一只素白的瓷碗，没有颜色，只有很浅的印花', en: 'Responds to restrained, quiet, unadorned objects.' },
  },

  'ART-12': {
    A: { zh: '翁同龢 楷书对联', alt: '红纸上端正的楷书，横平竖直，一笔一画很清楚', en: 'Responds to ordered, upright, structured forms.' },
    B: { zh: '副岛种臣 草书', alt: '笔画连绵飞动，浓淡变化很大，字形几乎认不出', en: 'Responds to gestural, free, expressive movement.' },
    C: { zh: '郑簠 隶书 (1691)', alt: '扁方的隶书大字，蚕头燕尾，古朴庄重', en: 'Responds to classical, historical, harmonious forms.' },
    D: { zh: '梁同书 行书对联', alt: '介于楷书和草书之间，流畅自然，有手写的松弛感', en: 'Responds to natural, relaxed, handwritten flow.' },
  },
});
Object.assign(FIELD_ZH, { 'art.still_life': '静物', 'layout.editorial_spread': '杂志内页', 'art.interior': '室内', 'art.city': '城市街景', 'design.magazine': '杂志封面', 'design.tableware': '器物', 'art.calligraphy': '书法' });
