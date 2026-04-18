var wms_layers = [];

var format_Magelang_0 = new ol.format.GeoJSON();
var features_Magelang_0 = format_Magelang_0.readFeatures(json_Magelang_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Magelang_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Magelang_0.addFeatures(features_Magelang_0);
var lyr_Magelang_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Magelang_0, 
                style: style_Magelang_0,
                popuplayertitle: 'Magelang',
                interactive: true,
                title: '<img src="styles/legend/Magelang_0.png" /> Magelang'
            });
var format_Wisata_Magelang_1 = new ol.format.GeoJSON();
var features_Wisata_Magelang_1 = format_Wisata_Magelang_1.readFeatures(json_Wisata_Magelang_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Wisata_Magelang_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Wisata_Magelang_1.addFeatures(features_Wisata_Magelang_1);
var lyr_Wisata_Magelang_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Wisata_Magelang_1, 
                style: style_Wisata_Magelang_1,
                popuplayertitle: 'Wisata_Magelang',
                interactive: true,
                title: '<img src="styles/legend/Wisata_Magelang_1.png" /> Wisata_Magelang'
            });

lyr_Magelang_0.setVisible(true);lyr_Wisata_Magelang_1.setVisible(true);
var layersList = [lyr_Magelang_0,lyr_Wisata_Magelang_1];
lyr_Magelang_0.set('fieldAliases', {'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'METADATA': 'METADATA', 'UPDATED': 'UPDATED', });
lyr_Wisata_Magelang_1.set('fieldAliases', {'Name': 'Name', 'Deskripsi': 'Deskripsi', 'Gambar': 'Gambar', 'Biaya': 'Biaya', 'Jam Buka': 'Jam Buka', });
lyr_Magelang_0.set('fieldImages', {'KDPKAB': '', 'KDPPUM': '', 'WADMKK': '', 'WADMPR': '', 'METADATA': '', 'UPDATED': '', });
lyr_Wisata_Magelang_1.set('fieldImages', {'Name': 'TextEdit', 'Deskripsi': '', 'Gambar': 'ExternalResource', 'Biaya': 'TextEdit', 'Jam Buka': '', });
lyr_Magelang_0.set('fieldLabels', {'KDPKAB': 'no label', 'KDPPUM': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'METADATA': 'no label', 'UPDATED': 'no label', });
lyr_Wisata_Magelang_1.set('fieldLabels', {'Name': 'no label', 'Deskripsi': 'no label', 'Gambar': 'no label', 'Biaya': 'no label', 'Jam Buka': 'no label', });
lyr_Wisata_Magelang_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});