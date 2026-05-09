const API = 'http://localhost:3000/users';

const usersContainer = document.getElementById('usersContainer');

const userForm = document.getElementById('userForm');

const nameInput = document.getElementById('name');

const emailInput = document.getElementById('email');

const userIdInput = document.getElementById('userId');

const formTitle = document.getElementById('formTitle');

const submitBtn = document.getElementById('submitBtn');

const cancelBtn = document.getElementById('cancelBtn');

const refreshBtn = document.getElementById('refreshBtn');

const message = document.getElementById('message');


function showMessage(text, type='success'){

    message.innerHTML = `
    
        <div class="alert ${type}">
            ${text}
        </div>
    
    `;

    setTimeout(() => {

        message.innerHTML = '';

    },3000);

}

async function getUsers(){

    try{

        const res = await fetch(API);

        const users = await res.json();

        usersContainer.innerHTML = '';

        users.forEach(user => {

            usersContainer.innerHTML += `

                <div class="user-card">

                    <div class="avatar">
                        <i class="fa-solid fa-user"></i>
                    </div>

                    <h3>${user.name}</h3>

                    <p>
                        <i class="fa-solid fa-envelope"></i>
                        ${user.email}
                    </p>

                    <p>
                        <i class="fa-solid fa-id-badge"></i>
                        ID: ${user.id}
                    </p>

                    <div class="actions">

                        <button
                            class="edit-btn"
                            onclick="editUser(${user.id}, '${user.name}', '${user.email}')"
                        >
                            Editar
                        </button>

                        <button
                            class="delete-btn"
                            onclick="deleteUser(${user.id})"
                        >
                            Eliminar
                        </button>

                    </div>

                </div>

            `;

        });

    }catch(error){

        showMessage('Error conectando al backend','error');

    }

}


userForm.addEventListener('submit', async (e) => {

    e.preventDefault();

    const userData = {

        name: nameInput.value,

        email: emailInput.value

    };

    try{

        if(userIdInput.value){

            await fetch(`${API}/${userIdInput.value}`,{

                method:'PUT',

                headers:{
                    'Content-Type':'application/json'
                },

                body: JSON.stringify(userData)

            });

            showMessage('Usuario actualizado');

        }else{

            await fetch(API,{

                method:'POST',

                headers:{
                    'Content-Type':'application/json'
                },

                body: JSON.stringify(userData)

            });

            showMessage('Usuario creado');

        }

        resetForm();

        getUsers();

    }catch(error){

        showMessage('Ocurrió un error','error');

    }

});


function editUser(id,name,email){

    userIdInput.value = id;

    nameInput.value = name;

    emailInput.value = email;

    formTitle.textContent = 'Editar Usuario';

    submitBtn.textContent = 'Actualizar Usuario';

    cancelBtn.classList.remove('hidden');

    window.scrollTo({

        top:0,

        behavior:'smooth'

    });

}


cancelBtn.addEventListener('click', resetForm);

function resetForm(){

    userForm.reset();

    userIdInput.value = '';

    formTitle.textContent = 'Crear Usuario';

    submitBtn.textContent = 'Guardar Usuario';

    cancelBtn.classList.add('hidden');

}


const deleteModal = document.getElementById('deleteModal');

const confirmDeleteBtn = document.getElementById('confirmDelete');

const cancelDeleteBtn = document.getElementById('cancelDelete');

let userToDelete = null;

/* OPEN MODAL */

function deleteUser(id){

    userToDelete = id;

    deleteModal.classList.remove('hidden');

}

/* CANCEL */

cancelDeleteBtn.addEventListener('click', () => {

    deleteModal.classList.add('hidden');

});

/* CONFIRM DELETE */

confirmDeleteBtn.addEventListener('click', async () => {

    try{

        await fetch(`${API}/${userToDelete}`,{

            method:'DELETE'

        });

        deleteModal.classList.add('hidden');

        showMessage('Usuario eliminado');

        getUsers();

    }catch(error){

        showMessage('No se pudo eliminar','error');

    }

});

/* REFRESH */

refreshBtn.addEventListener('click', getUsers);

/* INIT */

getUsers();