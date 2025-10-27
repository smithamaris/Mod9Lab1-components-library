import React, { useState } from "react";
import ProductDisplay from './components/ProductDisplay';
import AlertBox from './components/AlertBox';
import Button from './components/Button';
import Section from './components/Section';
import UserProfileCard from './components/UserProfileCard';


function App() {

  const [showAlert, setShowAlert] = useState(false);

  const user = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  role: 'Software Engineer',
  avatarUrl: 'https://images.unsplash.com/photo-1750535135696-4421c9a90746?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=580'
};

const product = {
    id: "1",
    name: "Wireless Headphones",
    price: 199.99,
    description: "High-quality wireless headphones with noise cancellation.",
    imageUrl: "https://plus.unsplash.com/premium_photo-1678099940967-73fe30680949?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=580",
    inStock: true
  };

const handleAddToCart = (productId: string) => {
  console.log(`Added product ${productId} to cart`);
    // setCartItems([...cartItems, productId]);
    setShowAlert(true);
  };


  return (
    <main className='bg-stone-900 text-white min-h-screen p-6 space-y-6'>
      <h1 className='text-4xl'>Components Library</h1>

      {showAlert && (
        <AlertBox
          type="success"
          message="Your profile has been updated successfully!"
          onClose={() => setShowAlert(false)}
        >
          
          <p className="text-sm">You can now continue using the application.</p>
          <Button text="Show Alert" onClick={() => setShowAlert(true)} />
        </AlertBox>
        
        
      )}
      

      <Section title='User Profile Card'>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis, eius explicabo eligendi corporis
             id magnam quas quaerat voluptates similique accusantium distinctio quibusdam, fuga blanditiis praesentium. 
             Laborum molestias iste asperiores error.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <UserProfileCard user={user} onEdit={(id) => alert(`Editing user ${id}`)}>
            <div className="text-sm text-gray-400 mt-2">Last login: 2 hours ago</div>
          </UserProfileCard>

          <UserProfileCard user={user} showEmail={false}>
            <div className="text-sm text-gray-400 mt-2">Custom content inside card.</div>
          </UserProfileCard>
        </div>
      </Section>

      <Section title="Product Display">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ProductDisplay
            product={product}
            showDescription
            showStockStatus
            onAddToCart={handleAddToCart}
          >
            <div className="text-sm text-gray-400">Free shipping available!</div>
          </ProductDisplay>

          <ProductDisplay
            product={{ ...product, inStock: false, name: "Smartwatch" }}
            onAddToCart={handleAddToCart}
          />
        </div>
      </Section>


      <Section title="Buttons">
        <div className='grid grid-cols-4 gap-2'>

        <Button text='Click me!'/>

        <Button text='Submit' type='submit' onClick={() => console.log('Submit')}/>

        <Button text='Reset' type='reset' onClick={() => console.log('Reset')}/>

        <Button text='Disabled' type='reset' disabled={true} onClick={() => console.log('Disabled')}/>

        </div>
      </Section>

      <Section title="AlertBox">
        <div className='grid gap-2'>

        <AlertBox type='success' message="Confirmed" onClose={() => alert("Closed")}>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ducimus, aut totam quod nulla soluta hic distinctio dignissimos, culpa earum facilis laborum, neque odit doloremque provident repudiandae placeat dolorem adipisci cupiditate!</p>
        </AlertBox>

        <AlertBox type='error' message="Deleted" onClose={() => alert("Deleted")}>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ducimus, aut totam quod nulla soluta hic distinctio dignissimos, culpa earum facilis laborum, neque odit doloremque provident repudiandae placeat dolorem adipisci cupiditate!</p>
        </AlertBox>
        
        <AlertBox type='info' message="Deleted" onClose={() => alert("Deleted")}>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ducimus, aut totam quod nulla soluta hic distinctio dignissimos, culpa earum facilis laborum, neque odit doloremque provident repudiandae placeat dolorem adipisci cupiditate!</p>
        </AlertBox>

        <AlertBox type='warning' message="Deleted" onClose={() => alert("Deleted")}>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ducimus, aut totam quod nulla soluta hic distinctio dignissimos, culpa earum facilis laborum, neque odit doloremque provident repudiandae placeat dolorem adipisci cupiditate!</p>
        </AlertBox>
        </div>
      </Section>



      {/* <Section title='User Profile Cards'>
        <div className='grid grid-cols-2'>

        <UserProfileCard user={user}> </UserProfileCard>
        
        <UserProfileCard user={user} onEdit={() => alert('Show edit')}> </UserProfileCard>

        <UserProfileCard user={user}>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. A, iure nulla tempore officiis non impedit, cupiditate dolore totam doloremque quo nesciunt modi quae vel fugit eius cum obcaecati similique quidem.</p>
        </UserProfileCard>

        </div>
      </Section> */}


    </main>
  )
}


export default App;