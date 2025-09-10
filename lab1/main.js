// import "./lib/three.js";

function getBox(w, h, d)
{
    let geometry = new THREE.BoxGeometry(w, h, d);
    let material = new THREE.MeshBasicMaterial({
        color: 0x00ff00
    });
    let mesh = new THREE.Mesh(geometry, material);
    return mesh;
}

function update(renderer, scene, camera)
{
    renderer.render(scene, camera);
    let box = scene.getObjectByName('box-1');
    box.rotation.y += 0.001;
    box.rotation.z += 0.001;

    requestAnimationFrame(() => {
        update(renderer, scene, camera);
    });
}

function init()
{
    var scene = new THREE.Scene();
    var box = getBox(1, 1, 1);
    box.name = 'box-1';
    var camera = new THREE.PerspectiveCamera(50, window.innerWidth/window.innerHeight, 1, 2000);
    var renderer = new THREE.WebGLRenderer();

    scene.add(box);
    camera.rotation.x = Math.PI * (-22 / 180);
    camera.rotation.y = Math.PI * (10 / 180);
    camera.position.x = 1;
    camera.position.y = 2;
    camera.position.z = 5;
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.getElementById('webgl').appendChild(renderer.domElement);
    update(renderer, scene, camera);
    // renderer.render(scene, camera);
}

init()
