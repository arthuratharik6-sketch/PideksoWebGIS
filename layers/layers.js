var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Jalan_1 = new ol.format.GeoJSON();
var features_Jalan_1 = format_Jalan_1.readFeatures(json_Jalan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_1.addFeatures(features_Jalan_1);
var lyr_Jalan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_1, 
                style: style_Jalan_1,
                popuplayertitle: 'Jalan',
                interactive: true,
                title: '<img src="styles/legend/Jalan_1.png" /> Jalan'
            });
var format_AreaLayanan_2 = new ol.format.GeoJSON();
var features_AreaLayanan_2 = format_AreaLayanan_2.readFeatures(json_AreaLayanan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreaLayanan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreaLayanan_2.addFeatures(features_AreaLayanan_2);
var lyr_AreaLayanan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreaLayanan_2, 
                style: style_AreaLayanan_2,
                popuplayertitle: 'Area Layanan',
                interactive: true,
                title: '<img src="styles/legend/AreaLayanan_2.png" /> Area Layanan'
            });
var format_SaluranKwarter_3 = new ol.format.GeoJSON();
var features_SaluranKwarter_3 = format_SaluranKwarter_3.readFeatures(json_SaluranKwarter_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SaluranKwarter_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SaluranKwarter_3.addFeatures(features_SaluranKwarter_3);
var lyr_SaluranKwarter_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SaluranKwarter_3, 
                style: style_SaluranKwarter_3,
                popuplayertitle: 'Saluran Kwarter',
                interactive: true,
                title: '<img src="styles/legend/SaluranKwarter_3.png" /> Saluran Kwarter'
            });
var format_SaluranTersierr_4 = new ol.format.GeoJSON();
var features_SaluranTersierr_4 = format_SaluranTersierr_4.readFeatures(json_SaluranTersierr_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SaluranTersierr_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SaluranTersierr_4.addFeatures(features_SaluranTersierr_4);
var lyr_SaluranTersierr_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SaluranTersierr_4, 
                style: style_SaluranTersierr_4,
                popuplayertitle: 'Saluran Tersierr',
                interactive: true,
                title: '<img src="styles/legend/SaluranTersierr_4.png" /> Saluran Tersierr'
            });
var format_Saluran_Sekunder_5 = new ol.format.GeoJSON();
var features_Saluran_Sekunder_5 = format_Saluran_Sekunder_5.readFeatures(json_Saluran_Sekunder_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Saluran_Sekunder_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Saluran_Sekunder_5.addFeatures(features_Saluran_Sekunder_5);
var lyr_Saluran_Sekunder_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Saluran_Sekunder_5, 
                style: style_Saluran_Sekunder_5,
                popuplayertitle: 'Saluran_Sekunder',
                interactive: true,
                title: '<img src="styles/legend/Saluran_Sekunder_5.png" /> Saluran_Sekunder'
            });
var format_SaluranPrimer_6 = new ol.format.GeoJSON();
var features_SaluranPrimer_6 = format_SaluranPrimer_6.readFeatures(json_SaluranPrimer_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SaluranPrimer_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SaluranPrimer_6.addFeatures(features_SaluranPrimer_6);
var lyr_SaluranPrimer_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SaluranPrimer_6, 
                style: style_SaluranPrimer_6,
                popuplayertitle: 'Saluran Primer',
                interactive: true,
    title: 'Saluran Primer<br />\
    <img src="styles/legend/SaluranPrimer_6_0.png" /> Trapesium<br />\
    <img src="styles/legend/SaluranPrimer_6_1.png" /> U<br />' });
var format_BangunanTalangdanGorong2_7 = new ol.format.GeoJSON();
var features_BangunanTalangdanGorong2_7 = format_BangunanTalangdanGorong2_7.readFeatures(json_BangunanTalangdanGorong2_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BangunanTalangdanGorong2_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BangunanTalangdanGorong2_7.addFeatures(features_BangunanTalangdanGorong2_7);
var lyr_BangunanTalangdanGorong2_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BangunanTalangdanGorong2_7, 
                style: style_BangunanTalangdanGorong2_7,
                popuplayertitle: 'Bangunan Talang dan Gorong2',
                interactive: true,
                title: '<img src="styles/legend/BangunanTalangdanGorong2_7.png" /> Bangunan Talang dan Gorong2'
            });
var format_BGPengambildanTalang_8 = new ol.format.GeoJSON();
var features_BGPengambildanTalang_8 = format_BGPengambildanTalang_8.readFeatures(json_BGPengambildanTalang_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BGPengambildanTalang_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BGPengambildanTalang_8.addFeatures(features_BGPengambildanTalang_8);
var lyr_BGPengambildanTalang_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BGPengambildanTalang_8, 
                style: style_BGPengambildanTalang_8,
                popuplayertitle: 'BG Pengambil dan Talang',
                interactive: true,
                title: '<img src="styles/legend/BGPengambildanTalang_8.png" /> BG Pengambil dan Talang'
            });
var format_Bangunanpengambil_9 = new ol.format.GeoJSON();
var features_Bangunanpengambil_9 = format_Bangunanpengambil_9.readFeatures(json_Bangunanpengambil_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Bangunanpengambil_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bangunanpengambil_9.addFeatures(features_Bangunanpengambil_9);
var lyr_Bangunanpengambil_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bangunanpengambil_9, 
                style: style_Bangunanpengambil_9,
                popuplayertitle: 'Bangunan pengambil',
                interactive: true,
                title: '<img src="styles/legend/Bangunanpengambil_9.png" /> Bangunan pengambil'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_Jalan_1.setVisible(true);lyr_AreaLayanan_2.setVisible(true);lyr_SaluranKwarter_3.setVisible(true);lyr_SaluranTersierr_4.setVisible(true);lyr_Saluran_Sekunder_5.setVisible(true);lyr_SaluranPrimer_6.setVisible(true);lyr_BangunanTalangdanGorong2_7.setVisible(true);lyr_BGPengambildanTalang_8.setVisible(true);lyr_Bangunanpengambil_9.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Jalan_1,lyr_AreaLayanan_2,lyr_SaluranKwarter_3,lyr_SaluranTersierr_4,lyr_Saluran_Sekunder_5,lyr_SaluranPrimer_6,lyr_BangunanTalangdanGorong2_7,lyr_BGPengambildanTalang_8,lyr_Bangunanpengambil_9];
lyr_Jalan_1.set('fieldAliases', {'FID_': 'FID_', 'Entity': 'Entity', 'Layer': 'Layer', 'Color': 'Color', 'Linetype': 'Linetype', 'Elevation': 'Elevation', 'LineWt': 'LineWt', 'RefName': 'RefName', });
lyr_AreaLayanan_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Area': 'Area', 'Bg_Pengamb': 'Bg_Pengamb', });
lyr_SaluranKwarter_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Layer': 'Layer', 'Shape_Leng': 'Shape_Leng', });
lyr_SaluranTersierr_4.set('fieldAliases', {'FID_': 'FID_', 'Entity': 'Entity', 'Layer': 'Layer', 'Color': 'Color', 'Linetype': 'Linetype', 'Elevation': 'Elevation', 'LineWt': 'LineWt', 'RefName': 'RefName', });
lyr_Saluran_Sekunder_5.set('fieldAliases', {'FID_': 'FID_', 'Entity': 'Entity', 'Layer': 'Layer', 'Color': 'Color', 'Linetype': 'Linetype', 'Elevation': 'Elevation', 'LineWt': 'LineWt', 'RefName': 'RefName', });
lyr_SaluranPrimer_6.set('fieldAliases', {'FID_': 'FID_', 'Entity': 'Entity', 'Layer': 'Layer', 'Color': 'Color', 'Linetype': 'Linetype', 'Elevation': 'Elevation', 'LineWt': 'LineWt', 'RefName': 'RefName', });
lyr_BangunanTalangdanGorong2_7.set('fieldAliases', {'Nomer_Klat': 'Nomer_Klat', 'Bangunan': 'Bangunan', 'HM': 'HM', 'Panjang': 'Panjang', 'B': 'B', 'H': 'H', });
lyr_BGPengambildanTalang_8.set('fieldAliases', {'Nomer_Klat': 'Nomer_Klat', 'Bangunan': 'Bangunan', 'HM': 'HM', 'Area': 'Area', 'Debit': 'Debit', 'B': 'B', 'B2': 'B2', 'H': 'H', 'H2': 'H2', 'Panjang_TG': 'Panjang_TG', 'B_TG': 'B_TG', 'H_TG': 'H_TG', });
lyr_Bangunanpengambil_9.set('fieldAliases', {'Nomer_Klat': 'Nomer_Klat', 'Bangunan': 'Bangunan', 'HM': 'HM', 'Area': 'Area', 'Debit': 'Debit', 'B': 'B', 'B2': 'B2', 'H': 'H', 'H2': 'H2', });
lyr_Jalan_1.set('fieldImages', {'FID_': 'TextEdit', 'Entity': 'TextEdit', 'Layer': 'TextEdit', 'Color': 'Range', 'Linetype': 'TextEdit', 'Elevation': 'TextEdit', 'LineWt': 'Range', 'RefName': 'TextEdit', });
lyr_AreaLayanan_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'Area': 'TextEdit', 'Bg_Pengamb': 'TextEdit', });
lyr_SaluranKwarter_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'Layer': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_SaluranTersierr_4.set('fieldImages', {'FID_': 'TextEdit', 'Entity': 'TextEdit', 'Layer': 'TextEdit', 'Color': 'Range', 'Linetype': 'TextEdit', 'Elevation': 'TextEdit', 'LineWt': 'Range', 'RefName': 'TextEdit', });
lyr_Saluran_Sekunder_5.set('fieldImages', {'FID_': 'TextEdit', 'Entity': 'TextEdit', 'Layer': 'TextEdit', 'Color': 'Range', 'Linetype': 'TextEdit', 'Elevation': 'TextEdit', 'LineWt': 'Range', 'RefName': 'TextEdit', });
lyr_SaluranPrimer_6.set('fieldImages', {'FID_': 'TextEdit', 'Entity': 'TextEdit', 'Layer': 'TextEdit', 'Color': 'Range', 'Linetype': 'TextEdit', 'Elevation': 'TextEdit', 'LineWt': 'Range', 'RefName': 'TextEdit', });
lyr_BangunanTalangdanGorong2_7.set('fieldImages', {'Nomer_Klat': 'TextEdit', 'Bangunan': 'TextEdit', 'HM': 'Range', 'Panjang': 'TextEdit', 'B': 'TextEdit', 'H': 'TextEdit', });
lyr_BGPengambildanTalang_8.set('fieldImages', {'Nomer_Klat': 'TextEdit', 'Bangunan': 'TextEdit', 'HM': 'Range', 'Area': 'TextEdit', 'Debit': 'TextEdit', 'B': 'TextEdit', 'B2': 'TextEdit', 'H': 'TextEdit', 'H2': 'TextEdit', 'Panjang_TG': 'TextEdit', 'B_TG': 'TextEdit', 'H_TG': 'TextEdit', });
lyr_Bangunanpengambil_9.set('fieldImages', {'Nomer_Klat': 'TextEdit', 'Bangunan': 'TextEdit', 'HM': 'Range', 'Area': 'TextEdit', 'Debit': 'TextEdit', 'B': 'TextEdit', 'B2': 'TextEdit', 'H': 'TextEdit', 'H2': 'TextEdit', });
lyr_Jalan_1.set('fieldLabels', {'FID_': 'hidden field', 'Entity': 'hidden field', 'Layer': 'hidden field', 'Color': 'hidden field', 'Linetype': 'hidden field', 'Elevation': 'hidden field', 'LineWt': 'hidden field', 'RefName': 'hidden field', });
lyr_AreaLayanan_2.set('fieldLabels', {'OBJECTID': 'hidden field', 'Area': 'inline label - visible with data', 'Bg_Pengamb': 'inline label - always visible', });
lyr_SaluranKwarter_3.set('fieldLabels', {'OBJECTID': 'hidden field', 'Layer': 'hidden field', 'Shape_Leng': 'hidden field', });
lyr_SaluranTersierr_4.set('fieldLabels', {'FID_': 'hidden field', 'Entity': 'hidden field', 'Layer': 'hidden field', 'Color': 'hidden field', 'Linetype': 'hidden field', 'Elevation': 'hidden field', 'LineWt': 'hidden field', 'RefName': 'hidden field', });
lyr_Saluran_Sekunder_5.set('fieldLabels', {'FID_': 'hidden field', 'Entity': 'hidden field', 'Layer': 'hidden field', 'Color': 'hidden field', 'Linetype': 'hidden field', 'Elevation': 'hidden field', 'LineWt': 'hidden field', 'RefName': 'hidden field', });
lyr_SaluranPrimer_6.set('fieldLabels', {'FID_': 'hidden field', 'Entity': 'hidden field', 'Layer': 'hidden field', 'Color': 'hidden field', 'Linetype': 'hidden field', 'Elevation': 'hidden field', 'LineWt': 'hidden field', 'RefName': 'header label - visible with data', });
lyr_BangunanTalangdanGorong2_7.set('fieldLabels', {'Nomer_Klat': 'inline label - visible with data', 'Bangunan': 'inline label - visible with data', 'HM': 'inline label - visible with data', 'Panjang': 'inline label - visible with data', 'B': 'inline label - visible with data', 'H': 'inline label - visible with data', });
lyr_BGPengambildanTalang_8.set('fieldLabels', {'Nomer_Klat': 'inline label - visible with data', 'Bangunan': 'inline label - visible with data', 'HM': 'inline label - visible with data', 'Area': 'inline label - visible with data', 'Debit': 'inline label - visible with data', 'B': 'inline label - visible with data', 'B2': 'inline label - visible with data', 'H': 'inline label - visible with data', 'H2': 'inline label - visible with data', 'Panjang_TG': 'inline label - visible with data', 'B_TG': 'inline label - visible with data', 'H_TG': 'inline label - visible with data', });
lyr_Bangunanpengambil_9.set('fieldLabels', {'Nomer_Klat': 'inline label - visible with data', 'Bangunan': 'inline label - visible with data', 'HM': 'inline label - visible with data', 'Area': 'inline label - visible with data', 'Debit': 'inline label - visible with data', 'B': 'inline label - visible with data', 'B2': 'inline label - visible with data', 'H': 'inline label - visible with data', 'H2': 'inline label - visible with data', });
lyr_Bangunanpengambil_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});